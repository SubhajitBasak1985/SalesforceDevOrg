public with sharing class AccountController {
    
    @AuraEnabled
    public static List<Account> getAccounts() {
        List<Account> accounts = [
            SELECT Id, Name, Phone, Website, Industry, AnnualRevenue, Type 
            FROM Account 
            ORDER BY Name
        ];
        return accounts;
    }
}