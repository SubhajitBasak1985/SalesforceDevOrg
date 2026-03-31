global class LeadProcessor implements Database.Batchable<sObject> {

    global Database.QueryLocator start(Database.BatchableContext bc)
    {
       String Query = 'SELECT Address,AnnualRevenue,City,CleanStatus,Company,Description,Email,' +
        ' FirstName,Id,Phone,PostalCode,LeadSource  FROM Lead'; 
        system.debug('Query---'+Query);
        return Database.getQueryLocator(Query);

    }

    global void execute(Database.BatchableContext bc, List<Lead> scope)
    {
        system.debug('scope--'+scope);
        list<Lead> leadList = new list<Lead>();
        For(Lead s: scope){
            s.LeadSource = 'Dreamforce';
            leadList.add(s);
        }
        Update leadList;
        
    }    

    global void finish(Database.BatchableContext bc)
    {
        
    }    

}