@isTest

Public class TestRestrictContactByName{
    static testMethod void TestTestRestrictContactByName(){
    
         test.startTest();
         Contact con = new Contact();
         con.FirstName = 'Ravi';
         con.LastName = 'INVALIDNAME';
         try{
             insert con;
             }Catch(Exception e){}
            
         test.stopTest();  
    
    }
}