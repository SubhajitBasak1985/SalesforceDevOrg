Public with sharing Class RandomContactFactory{
    RandomContactFactory(){}
    
    Public Static List<Contact> generateRandomContacts(integer noOfCon, String s){
        
        List<Contact> conList = new List<Contact>();
        
        for(Integer i=1; i<= noOfCon; i++ ){
        Contact c = new Contact();
            c.FirstName = 'Test'+ i;
            c.LastName = s;
            conList.add(c);
        }
        return conList;
       
    }

}