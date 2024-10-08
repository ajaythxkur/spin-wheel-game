module meow::meow_spin {
    use std::signer::address_of;
    use aptos_framework::object::{Self, Object};
    use aptos_std::type_info;
    use aptos_framework::aptos_account;
    use aptos_std::smart_vector::{Self, SmartVector};
    use aptos_framework::randomness;
    use aptos_framework::event;
    use std::vector;
    use std::string::{Self, String};
    use aptos_framework::coin;

    struct ObjectController has key {
        extend_ref: object::ExtendRef,
    }

    struct TokenConfig has key {
        coin_type: vector<u8>,
        min_spin_amount: u64,
    }

    struct Config has key {
        thousand_x_on: u64,
        hundered_x_on: u64,
        ten_x_on: u64,
        two_x_on: u64,
    }

    struct UserWinning has key {
        wins: SmartVector<address>
    }

    #[resource_group_member(group = aptos_framework::object::ObjectGroup)]
    struct Claim has key {
        coin_type: vector<u8>,
        win_amount: u64,
        win_multiplier: u64,
        delete_ref: object::DeleteRef,
    }

    #[event]
    struct SpinEvent has store, drop {
        claim_object: address,
        win_amount: u64,
        win_multiplier: u64,
    }

    #[event]
    struct Counter has store, drop {
        count: u64
    }

    const ENOT_MEOW_DEV: u64 = 0;
    const ENO_TOKEN_CONFIGRATION: u64 = 1;
    const EINCORRECT_COIN: u64 = 2;
    const ENOT_ENOUGH_COINS: u64 = 3;
    const ECLAIM_DOES_NOT_EXIST: u64 = 4;
    const ENOT_OBJECT_OWNER: u64 = 5;
    const ENO_WINS: u64 = 6;
    const ENO_CONFIG: u64 = 7;

    const APP_SEED: vector<u8> = b"MEOW_SPIN";
    const MAX_RANGE: u64 = 1000000;
    const UPPER_BOUND: u64 = 10000;

    fun init_module(creator: &signer) {
        let constructor_ref = &object::create_named_object(creator, APP_SEED);
        let obj_signer = &object::generate_signer(constructor_ref);
        move_to(obj_signer, ObjectController {
            extend_ref: object::generate_extend_ref(constructor_ref),
        });
    }

    fun get_app_signer_addr(): address {
        object::create_object_address(&@meow, APP_SEED)
    }

    fun get_app_signer(): signer acquires ObjectController {
        object::generate_signer_for_extending(&borrow_global<ObjectController>(get_app_signer_addr()).extend_ref)
    }

    public entry fun set_wheel_configuration(account: &signer, thousand_x_on: u64, hundered_x_on: u64, ten_x_on: u64, two_x_on: u64) acquires Config {
        assert_is_admin(address_of(account));
        if(!exists<Config>(address_of(account))){
            move_to(account, Config {
                thousand_x_on,
                hundered_x_on,
                ten_x_on,
                two_x_on,
            });
        } else {
            let config = borrow_global_mut<Config>(address_of(account));
            config.thousand_x_on = thousand_x_on;
            config.hundered_x_on = hundered_x_on;
            config.ten_x_on = ten_x_on;
            config.two_x_on = two_x_on;
        };
    }

    public entry fun set_coin_configuration<CoinType>(account: &signer, min_spin_amount: u64) acquires TokenConfig {
        assert_is_admin(address_of(account));
        if(!exists<TokenConfig>(address_of(account))){
            let token_config = TokenConfig {
                coin_type: coin_struct_name<CoinType>(),
                min_spin_amount
            };
            move_to(account, token_config);
        } else {
            let token_config = borrow_global_mut<TokenConfig>(address_of(account));
            token_config.coin_type = coin_struct_name<CoinType>();
            token_config.min_spin_amount = min_spin_amount;
        };
    }
    
    public entry fun deposit_funds<CoinType>(account: &signer, amount: u64) {
        aptos_account::transfer_coins<CoinType>(account, get_app_signer_addr(), amount);
    }

    public entry fun withdraw_funds<CoinType>(account: &signer, amount: u64) acquires ObjectController {
        assert_is_admin(address_of(account));
        let app_signer = &get_app_signer();
        aptos_account::transfer_coins<CoinType>(app_signer, address_of(account), amount);
    }

    inline fun coin_struct_name<CoinType>(): vector<u8> {
        let coin_type_info = type_info::type_of<CoinType>();
        type_info::struct_name(&coin_type_info)
    }

    #[randomness]
    entry fun spin_wheel<CoinType>(account: &signer) acquires TokenConfig, UserWinning, Config  {
        assert_config_exists();
        assert_token_config_exists();
        let token_config = borrow_global<TokenConfig>(@meow_admin);
        assert_coin_type_correct(coin_struct_name<CoinType>(), token_config.coin_type);
        aptos_account::transfer_coins<CoinType>(account, get_app_signer_addr(), token_config.min_spin_amount);
        let random_value = randomness::u64_range(0, MAX_RANGE);
        let config = borrow_global<Config>(@meow_admin);
        let multiplier = if (random_value < config.thousand_x_on) {
            1000
        } else if(random_value < (config.thousand_x_on + config.hundered_x_on)) { 
            100
        } else if (random_value < (config.thousand_x_on + config.hundered_x_on + config.ten_x_on)) { 
            10
        } else if (random_value < (config.thousand_x_on + config.hundered_x_on + config.ten_x_on + config.two_x_on)) { 
            2
        } else {
            0
        };
        if(multiplier != 0){
            let constructor_ref = &object::create_object(address_of(account));
            let obj_signer = &object::generate_signer(constructor_ref);
            let win_amount = token_config.min_spin_amount * multiplier;
            assert!(coin::balance<CoinType>(get_app_signer_addr()) >= win_amount, ENOT_ENOUGH_COINS);
            move_to(obj_signer, Claim {
                coin_type: token_config.coin_type,
                win_amount,
                win_multiplier: multiplier,
                delete_ref: object::generate_delete_ref(constructor_ref)
            });
            event::emit<SpinEvent>(
                SpinEvent {
                    claim_object: object::address_from_constructor_ref(constructor_ref),
                    win_amount,
                    win_multiplier: multiplier,
                }
            );
            if(!exists<UserWinning>(address_of(account))){
                move_to(account, UserWinning {
                    wins: smart_vector::singleton(object::address_from_constructor_ref(constructor_ref))
                });
            } else {
                let winnings = borrow_global_mut<UserWinning>(address_of(account));
                smart_vector::push_back(&mut winnings.wins, object::address_from_constructor_ref(constructor_ref));
            };
        } else {
            event::emit<SpinEvent>(
                SpinEvent {
                    claim_object: @0x0,
                    win_amount: 0,
                    win_multiplier: multiplier,
                }
            );
        };
        event::emit<Counter>(
            Counter {
                count: random_value
            }
        );
    }

    public entry fun claim_winnings<CoinType>(account: &signer, claim_object: Object<object::ObjectCore>) acquires Claim, UserWinning, ObjectController {
        let obj_addr = object::object_address(&claim_object);
        assert_claim_exists(obj_addr);
        assert_is_object_owner(claim_object, address_of(account));
        let Claim {
            coin_type,
            win_amount,
            win_multiplier: _,
            delete_ref
        } = move_from<Claim>(obj_addr);
        assert_coin_type_correct(coin_struct_name<CoinType>(), coin_type);
        object::delete(delete_ref);
        aptos_account::transfer_coins<CoinType>(&get_app_signer(), address_of(account), win_amount);
        let winnings = borrow_global_mut<UserWinning>(address_of(account));
        let (exist, idx) = smart_vector::index_of(&winnings.wins, &obj_addr);
        if(exist){
            smart_vector::remove(&mut winnings.wins, idx);
        };
    }

    fun assert_is_admin(addr: address) {
        assert!(addr == @meow_admin, ENOT_MEOW_DEV);
    }
    fun assert_coin_type_correct(coin_a: vector<u8>, coin_b: vector<u8>) {
        assert!(coin_a == coin_b, EINCORRECT_COIN);
    }
    fun assert_token_config_exists(){
        assert!(exists<TokenConfig>(@meow_admin), ENO_TOKEN_CONFIGRATION);
    }
    fun assert_config_exists(){
        assert!(exists<Config>(@meow_admin), ENO_CONFIG);
    }
    fun assert_not_enough_coins(amount_a: u64, amount_b: u64) {
        assert!(amount_a >= amount_b, ENOT_ENOUGH_COINS);
    }
    fun assert_claim_exists(addr: address) {
        assert!(exists<Claim>(addr), ECLAIM_DOES_NOT_EXIST);
    }
    fun assert_is_object_owner(object: Object<object::ObjectCore>, addr: address) {
        assert!(object::is_owner(object, addr), ENOT_OBJECT_OWNER);
    }

    #[view]
    public fun get_user_wins(addr: address): vector<address> acquires UserWinning {
        assert!(exists<UserWinning>(addr), ENO_WINS);
        let winnings = borrow_global<UserWinning>(addr);
        let i = 0;
        let user_wins = vector::empty<address>();
        while(i < smart_vector::length(&winnings.wins)){
            vector::push_back(&mut user_wins, *smart_vector::borrow(&winnings.wins, i));
            i = i + 1;
        };
        user_wins
    }

    #[view]
    public fun get_claim_details(addr: address): (String, u64, u64) acquires Claim {
        assert_claim_exists(addr);
        let claim = borrow_global<Claim>(addr);
        (string::utf8(claim.coin_type), claim.win_amount, claim.win_multiplier)
    }

    #[view]
    public fun get_coin_configuration(): (String, u64) acquires TokenConfig {
        assert_token_config_exists();
        let token_config = borrow_global<TokenConfig>(@meow_admin);
        (string::utf8(token_config.coin_type), token_config.min_spin_amount)
    }

    #[view]
    public fun get_configuration(): (u64, u64, u64, u64) acquires Config {
        assert_config_exists();
        let config = borrow_global<Config>(@meow_admin);
        (config.thousand_x_on, config.hundered_x_on, config.ten_x_on, config.two_x_on)
    }

    #[view]
    public fun get_coin_balance<CoinType>(addr: address): u64 {
        coin::balance<CoinType>(addr)
    }

    #[view]
    public fun get_pool<CoinType>(): u64 {
        coin::balance<CoinType>(get_app_signer_addr())
    }

    #[test_only]
    struct MyCoin has key {}

    #[test_only]
    fun init_module_for_test(account: &signer){
        init_module(account);
    }

    // #[test(account = @meow_admin)]
    // #[randomness]
    // fun spin_wheel_testing(account: &signer, amount: u64) {
    //     init_module_for_test(account)
    //     deposit_funds(account, 10)
    // }
}