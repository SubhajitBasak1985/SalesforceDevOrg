public class GoogleApiController {
    
    // apex classs
    @AuraEnabled public static String getAddressAutoComplete(String searchPhrase){
        String autoCompleteResponse = makeCallOut(urlBuilderForAutoComplete(searchPhrase));
        Google_AutoComplete_Wrapper resp = (Google_AutoComplete_Wrapper)JSON.deserialize(autoCompleteResponse, Google_AutoComplete_Wrapper.class);
        system.debug('Response: ' + resp);
        return JSON.serialize(resp.predictions);
    }
    
    /*
    * Purpose : Method to return autocomplete prediction for australia from Google Maps API to Lightning component
    * JIRA# : DCR-9502 : Google address suggestion - only suggests US of A address
    */
    @AuraEnabled public static String getAddressAutoCompleteForAccidentLoc(String searchPhrase){
        //SIRABAU-1031 starts
        String url = '';
        url+=Label.Google_API_AutoComplete_URL;
        url+=EncodingUtil.urlEncode(searchPhrase, 'UTF-8');
        url+='&components=country:AU';
        url+='&types=geocode';
        url+='&language=en';
        url+='&location='+Label.CTP_NSWLatLong;
        url+='&radius='+Label.CTP_NSWRadius;
        url+='&key='+Label.Google_API_Key; 
        
        System.debug('URL is==>'+url);   
        String autoCompleteResponse = makeCallOut(url);
        Google_AutoComplete_Wrapper resp = (Google_AutoComplete_Wrapper)JSON.deserialize(autoCompleteResponse, Google_AutoComplete_Wrapper.class);
        
        return JSON.serialize(resp.predictions);
    }
    
    /*
    * Purpose : Method to return autocomplete place details when user selects a place on ligthning component as his home address
    * JIRA# : DCR-2810 : [MAIN] OLCS - Claimant Reviews their Personal Information
    */
    @AuraEnabled public static String getSelectedPlaceDetails(String placeId){
        String placeDetailsResponse = makeCallOut(urlBuilderForPlaceDetails(placeId));
        system.debug('placeDetailsResponse--'+placeDetailsResponse);
        Google_PlaceDetails_Wrapper resp = (Google_PlaceDetails_Wrapper)JSON.deserialize(placeDetailsResponse, Google_PlaceDetails_Wrapper.class);
        return JSON.serialize(resp);
    }
    
    /*
    * Purpose : Private Generic method to make GET callout to external system
    * Author : Ashish
    * Modified on : 19-Jan-2018
    * JIRA# : DCR-2810 : [MAIN] OLCS - Claimant Reviews their Personal Information
    */
    
    private static String makeCallOut(String urlEndpoint){
        String result;
        try{
            Http http = new Http();
            HttpRequest request = new HttpRequest();
            request.setEndpoint(urlEndpoint);
            request.setMethod('GET');
            HttpResponse response = http.send(request);
            system.debug('response---------------------'+response);
            return response.getBody();
        }catch(Exception e){
            System.debug('exception occurred'+e);
            System.debug('exception at line'+e.getLineNumber());
            return e.getMessage();
        }
    }
    
    /*
    * Purpose : Private Method to generate URL endpoint for Google Maps API prediction callout
    * Author : Ashish
    * Modified on : 19-Jan-2018
    * JIRA# : DCR-2810 : [MAIN] OLCS - Claimant Reviews their Personal Information
    */
    private static String urlBuilderForAutoComplete(String searchPhrase){
        String url = '';
        url+=Label.Google_API_AutoComplete_URL;
        url+=EncodingUtil.urlEncode(searchPhrase, 'UTF-8');
        url+='&types=geocode';
        url+='&language=en';
        
        //SIRABAU-961 starts
        url+='&location='+Label.CTP_NSWLatLong  ;
        url+='&radius='+Label.CTP_NSWRadius;
        
        //SIRABAU-961 end
        url+='&key='+Label.Google_API_Key;   
        System.debug('URL is==>'+url);
        
        return url;
    }
    
    /*
    * Purpose : Private Method to generate URL endpoint for Google Maps API Place Details callout
    * JIRA# : DCR-2810 : [MAIN] OLCS - Claimant Reviews their Personal Information
    */
    private static String urlBuilderForPlaceDetails(String placeId){
        String url = '';
        url+=Label.Google_API_Details_URL;
        url+=placeId;
        url+='&language=en';
        url+='&key='+Label.Google_API_Key;   
        System.debug('URL is==>'+url);
        
        return url;
    }
    
    /*
     * Purpose : Private Method to retrieve address details from longitude and latitude for edit draft
     * JIRA# : DCR-5016 : Edit Draft
     */
    private static String urlBuilderForLatLngDetails(String latlng){
        String url = '';
        url+=Label.GoogleAPIRetriveAddress;
        url+=latlng;
        url+='&language=en';
        url+='&sensor=true';   
        System.debug('URL is==>'+url);
        return url;
    }
    
    /*
     * Purpose : Method to return Address based on longitude and latitude
     * JIRA# : DCR-5016 : Edit Draft
     */
    @AuraEnabled public static String getAddressFromLatLng(String latlng){
        String response = makeCallOut(urlBuilderForLatLngDetails(latlng));
        system.debug('response  for LatandLNG-->> '+response);
        System.Debug('>>> JSON.deserialize(response) >>>'+JSON.serialize(response));
        return response;
    }
    
    /*Wrappers for Google AutoComplete Prediction response*/
    /*
    * Purpose : Template Wrapper class to save deserialized response from Google Maps API Predictions Autocomplete callout
    * JIRA# : DCR-2810 : [MAIN] OLCS - Claimant Reviews their Personal Information
    */
    
    public class Google_AutoComplete_Wrapper{
        public List<Prediction>predictions;
        public String status;
    }
    public class Prediction{
        public String description;
        public string id;
        public String place_id;
        public String reference;
        public List<Term>terms;
    }
    public class Term{
        public integer offset;
        public String value;
    }
    
    /*Wrappers for Google Place Details with place id response*/
    /*
    * Purpose : Template Wrapper class to save deserialized response from Google Maps API Place Details callout
    * JIRA# : DCR-2810 : [MAIN] OLCS - Claimant Reviews their Personal Information
    */
    public class Google_PlaceDetails_Wrapper{
        public Result result;
        public String status;
    }
    
    /*
    * Purpose : Template Wrapper class to save deserialized response from Google Maps API Place Details callout with geo coordinates
    */  
    public class Result{
        public List<AddressComponent>address_components;
        public String formatted_address;
        public String icon;
        public String id;
        public String place_id;
        public String url;
        public String reference;
        public Geometry geometry;
        
    }
    
    public class AddressComponent{
        public String long_name;
        public String short_name;
        public List<String>types;
    }
    
    public class Geometry {
        public Location location;
    }
    
    
    
    public class Location {
        public Double lat;
        public Double lng;
    }
}