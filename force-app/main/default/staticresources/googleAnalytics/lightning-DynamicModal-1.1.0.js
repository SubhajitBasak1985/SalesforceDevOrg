var options;
(function ($) {
   
	
    $.fn.DynamicModal = function (option) {
	    options=option;
        this.click(function (e) {
		  options=option;
		  //openDynamicModal(this); 
		  e.preventDefault();
		});
	};
	})(jQuery); 
    
     function openDynamicModal(domObj,selectlist,selectedValue){  
        options = $.extend({
                Confirm: "Yes",
                Cancel: "No",
                ModelName: "#dynmicmodal",
                Title: "Confirm",
                Text: "Are you sure?",
                OK: function (data) {
                    window.location.href = data.url;
                    return true;
                }
            }, options);

            var selected = $(domObj),
                param = {
                    title: (typeof selected.data('title') === 'undefined' ? options.Title : selected.data('title')),
                    method: (typeof selected.data('method') === 'undefined' ? 'Confirm' : selected.data('method')),
                    values: (typeof selected.data('values') === 'undefined' ? null : selected.data('values')),
                    text: (typeof selected.data('text') === 'undefined' ? options.Text : selected.data('text')),
                    modalName: (typeof selected.data('modal') === 'undefined' ? options.ModelName : selected.data('modal')),
                    url: domObj.href

                }, handle = {
                    confirm: '[data-confirm="modal"]',
                    decline: '[data-cancel="modal"]',
                    body: ".modalbody"

                }, makeSelectList = function (data) {
                    
                    if(typeof data=='undefined' || data.length<=0 || data===''){
                        return '';
                    }
                    
                    var optagroup=param.optagroup;
                    
                    var i, html = ''+param.text;
                           html=html+'<select name="optionalextras" class="form-control">';
                     for (var key in data) {
                       if(selectedValue==key){
                         html += "<option selected title=\"" + data[key]+ "\" value=\"" + key + "\">" + data[key] + "</option>";
                       }else{
                          html += "<option title=\"" + data[key]+ "\" value=\"" + key + "\">" + data[key] + "</option>";
                       }
                    }

                    html += '</select>';
                    return html;

                },
                makeOptaSelectList = function (data) {
                         var i, html = ''+param.text;
                           html=html+'<select name="optionalextras" class="form-control">';
                  
                  var obj = $.parseJSON(data);
                  //console.log(obj);
                     $.each( obj.data, function( i, item ) {
                          html += "<optgroup  label=\"" + item.groupname+ "\">";
                       $.each( item.list, function( i, item2 ) {
                       if(selectedValue==item2.key){
                         html += "<option selected title=\"" + item2.key+ "\" value=\"" + item2.key + "\">" + item2.value+ "</option>";
                       }else{
                          html += "<option title=\"" + item2.key+ "\" value=\"" + item2.key + "\">" +item2.value + "</option>";
                       
                      } });
                        html +="</optgroup>";
                    });

                    html += '</select>';
                    return html;

                },
                makeRadioList = function (data) {

                    var i, html =  ''+param.text;

                    for (i = 0; i < data.length; i += 1) {

                        html += "<div class=\"radio\"><label>";
                        html += "<input type=\"radio\" name=\"optionalextras\" id=\"" + data[i] + "\"  value=\"" + data[i] + "\" />" + data[i];
                        html += "</label></div>";
                    }
                    return html;

                },makeInput = function (data) {

                    var html = ''+param.text;
                        html += "<div class=\"bootbox-body\">";
						if(selectedValue==null || typeof selectedValue === 'undefined' || selectedValue==''){
                            html += "<input name='inputText' type=\"text\" class=\"bootbox-input bootbox-input-text form-control\">";                          
						
						}else{
						    html += "<input value="+selectedValue+" name='inputText' type=\"text\" class=\"bootbox-input bootbox-input-text form-control\">";
						}
                        html += "</div>";
                   return html;

                },

                
				buildModal = function () {

                    var message;

                    switch (param.method) {
                        case "select":
                            message = makeSelectList((typeof selectlist === 'undefined' ? selected.data('values'):selectlist));
                            break;
                        case "selectoptagroup":
                            message = makeOptaSelectList((typeof selectlist === 'undefined' ? selected.data('values'):selectlist));
                            break;    
                        case "radio":
                            message = makeRadioList(param.values.split('/'));
                            break;
					   case "input":
                            message = makeInput();
                            break;
                        default:
                            message = param.text;
                            break;
                    }

                  
                    $(param.modalName + " .hdText").html(param.title);console.log(message);
                    console.log(handle.body);console.log($(param.modalName).find(handle.body)); 
                    $(param.modalName).find(handle.body).empty().html(message);
                    $(handle.decline).empty().html(options.Cancel);
                    $(handle.confirm).empty().html(options.Confirm);
                    $(param.modalName).data('bs.modal', null);
					$(param.modalName).data('modal', null);
					$(param.modalName).show();
					$(param.modalName).next('div.slds-backdrop').show();
					  
                    $(handle.confirm).off('click').on('click', function () {
                        var selectedValue = $('input[name = "optionalextras"]:checked').val() || $('select[name = "optionalextras"]').val() ||
						                    $('input[name = "inputText"]').val(),
                                            result = { url: param.url, data: selectedValue, message: param.text.replace('xxx', selectedValue) };

                        var retvalue=options.OK(result);
                      if(retvalue){
                          $(handle.decline).click();
                       }
                    });
                    return false;
                };

            buildModal();
        }

    //};
