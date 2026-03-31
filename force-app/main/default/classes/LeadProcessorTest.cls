@isTest(SeeAllData=false)
private class LeadProcessorTest{

    @testSetup 
    static void setup() {
        List<Lead> leadList = new List<Lead>();
        for(integer i=1; i<=200; i++){
            Lead lt = new Lead();
            lt.LastName = 'Ravi' + i;
            lt.Company = 'Capgemini';
            lt.City = 'Asansol';
            lt.LeadSource = 'DreamForce';
            //lt.Address = 'abc';
            lt.AnnualRevenue = 125;
            lt.PostalCode = '713325';
            lt.Phone = '9832174742';
            lt.FirstName =  'test';
            lt.Email = 'abc@gmail.com';
            leadList.add(lt);
            
        }
        insert leadList;
        
        

        
        system.debug('leadList--'+leadList.size());
    }

    static testmethod void test() {        
        Test.startTest();
        LeadProcessor uca = new LeadProcessor();
        Id batchId = Database.executeBatch(uca);
        Test.stopTest();

        // after the testing stops, assert records were updated properly
        //System.assertEquals(10, [select count() from contact where MailingCity = 'New York']);
    }
    
}