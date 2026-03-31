@isTest
public class DailyLeadProcessorTest{
     public static String CRON_EXP = '0 0 0 15 3 ? 2022';
     public static testmethod void test1(){
      Test.startTest();
        List<Lead> leadList = new List<Lead>();
        for(integer i=1; i<=200; i++){
            Lead lt = new Lead();
            lt.LastName = 'Ravi' + i;
            lt.Company = 'Capgemini';
            lt.City = 'Asansol';
            lt.LeadSource = '';
            //lt.Address = 'abc';
            lt.AnnualRevenue = 125;
            lt.PostalCode = '713325';
            lt.Phone = '9832174742';
            lt.FirstName =  'test';
            lt.Email = 'abc@gmail.com';
            leadList.add(lt);
            
        }
        insert leadList;

       // This test runs a scheduled job at midnight Sept. 3rd. 2022
        
       // Schedule the test job
       String jobId = System.schedule('DailyLeadProcessor', CRON_EXP, new DailyLeadProcessor());
      // Get the information from the CronTrigger API object 
         CronTrigger ct = [SELECT Id, CronExpression, TimesTriggered, NextFireTime FROM CronTrigger WHERE id = :jobId]; 
       // Verify the expressions are the same System.assertEquals(CRON_EXP, ct.CronExpression); 
      // Verify the job has not run 
      //System.assertEquals(0, ct.TimesTriggered); 
      // Verify the next time the job will run 
      //System.assertEquals('2022-09-03 00:00:00', String.valueOf(ct.NextFireTime));   
      Test.stopTest();        
     }
}