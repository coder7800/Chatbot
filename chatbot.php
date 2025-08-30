<?php

include('config.php');

//if user send message then get it
if(isset($_GET['message'])){


    $message = $_GET['message'];

    //name of the table is messages
   $stmt= $conn->prepare("SELECT response FROM messages WHERE text = ? LIMIT 1");
    $stmt->bind_param('s',$message);//replace ? with this $message

   //execute query
   if($stmt->execute()){
        $stmt->bind_result($respose_message);
        $stmt->store_result();

        if($stmt->num_rows() == 1){

            $stmt->fetch();
            $result = ['response_message'=>$respose_message];
           echo json_encode($result);
         }
        else{
            //when the chatbot has no answer
            echo json_encode(['response_message'=>'what!']);
        } 

     else{
        echo json_encode(['response_message'=>'what!']);
    }

   }





}





?>