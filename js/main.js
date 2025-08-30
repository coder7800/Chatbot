
//elements
var sendBtn=document.getElementById('sendBtn');
var textbox=document.getElementById('textbox');
var chatContainer=document.getElementById('chatContainer');
var httpRequest = new XMLHttpRequest();


setTimeout(function(){
    chatbotSendMessage("how are you");
},1000);




function chatbotSendMessage(messageText){

    var messageElement =document.createElement('div');
    messageElement.classList.add('w-50');
    messageElement.classList.add('float-left');
    messageElement.classList.add('shadow-sm');
    messageElement.style.margin ="10px";
    messageElement.style.padding="5px";


    messageElement.innerHTML ="<span>Chatbot: </span>" +
    "<span style=" + "margin-top: 10px; padding: 10px"+">"+  messageText  +"</span>";


    chatContainer.appendChild(messageElement);
     //duration of the appearance of the message send
     messageElement.animate([{easing:"ease-in",opacity:0.4},{opacity:1}],{duration:1000});

     //scroll to last message
     chatContainer.scrollTop = chatContainer.scrollHeight;
   

}





function sendMessage(messageText){

    var messageElement =document.createElement('div');
    messageElement.classList.add('w-50');
    messageElement.classList.add('float-right');
    messageElement.classList.add('shadow-sm');
    messageElement.style.margin ="10px";
    messageElement.style.padding="5px";


    messageElement.innerHTML ="<span>You: </span>" +
    "<span style=" + "margin-top: 10px; padding: 10px"+">"+  messageText  +"</span>";

    //duration of the appearance of the message send
    messageElement.animate([{easing:"ease-in",opacity:0.4},{opacity:1}],{duration:1000});


    chatContainer.appendChild(messageElement);

    chatContainer.scrollTop = chatContainer.scrollHeight;

    makeRequest(messageText);


}






function server_response(){


    if(httpRequest.readyState == XMLHttpRequest.DONE && httpRequest.status == 200){

        var result = JSON.parse(httpRequest.responseText);
   
       var messageElement =document.createElement('div');
       messageElement.classList.add('w-50');
       messageElement.classList.add('float-left');
       messageElement.classList.add('shadow-sm');
       messageElement.style.margin ="10px";
       messageElement.style.padding="5px";
   
   
       messageElement.innerHTML ="<span>Chatbot: </span>" +
       "<span style=" + "margin-top: 10px; padding: 10px"+">"+  result.response_message  +"</span>";
   
      /* setTimeout(()=>{       
        chatContainer.appendChild(messageElement);
        chatContainer.scrollTop = chatContainer.scrollHeight;},2000);*/

       chatContainer.appendChild(messageElement);
        //duration of the appearance of the message send
        messageElement.animate([{easing:"ease-in",opacity:0.4},{opacity:1}],{duration:1000});

        chatContainer.scrollTop = chatContainer.scrollHeight;
       }
       

}






function makeRequest(messageText){


    //ajax database
    httpRequest.open('GET','chatbot.php?message='+messageText,true);//send variable as name/id = message
    httpRequest.send();
    httpRequest.onreadystatechange =server_response;

}







sendBtn.addEventListener('click',function(e){

   if(textbox.value == ""){

      alert('please type in a message');      

   } else{
  let messageText = textbox.value;
  sendMessage(messageText);
  textbox.value ="";
   }

});