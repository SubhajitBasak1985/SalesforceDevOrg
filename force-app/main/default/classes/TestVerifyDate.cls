@isTest

class TestVerifyDate{
    static testMethod void TestVerifyDate1() {
         test.startTest();
         Date Date1 = system.today();
         Date Date2 = system.today() - 2;
         VerifyDate.CheckDates(Date1,Date2); 
         test.stopTest();  
    }
    
    static testMethod void TestVerifyDate2() {
         test.startTest();
         Date Date2 = system.today();
         Date Date1 = system.today() - 2;
         VerifyDate.CheckDates(Date1,Date2); 
         test.stopTest();  
    }
}