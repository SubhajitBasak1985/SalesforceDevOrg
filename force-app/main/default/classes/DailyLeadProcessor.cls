global class DailyLeadProcessor implements Schedulable {
    
    // Execute at regular intervals
    global void execute(SchedulableContext ctx){
        List<Lead> leadList = [SELECT Background_Color__c,City,LeadSource FROM Lead WHERE LeadSource = null];
        
        if (!leadList.isEmpty()){
            
            For(Lead lt  :leadList){
                lt.LeadSource  = 'Dreamforce';
            }
            update leadList;
        }
    
    }
}