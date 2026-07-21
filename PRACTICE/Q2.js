function createBankAccount(accountholder,mobile,email,balance){
    let accountholder = balance;
    return{
        accountholder,
        mobile,
        email,
        //deposit amount
        deposit(amount){
            if(amount > 0){
                accountbalance += amount;
                console.log(`rupees ${amount} deposit successfully.`);
            }
            else{
                console.log("Invalid amount");

            }
        },
        //withdraw money
        
    }


}
