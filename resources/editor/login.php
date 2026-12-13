<?php
    if ($_POST["action"] == "check") {
        if (session_start() && !empty($_SESSION["loggedin"]))
            echo 1;
        else
            echo 0;
        exit;
    }
    elseif ($_POST["action"] == "login")  {

        if (!session_start()) {
            echo "<h5 id='login-failure'>An error occurred, please contact the site administrator.</h5>";
        }
        
        $_SESSION["loggedin"] = "test";
        echo "1<h5 id='login-success'>Login Successful!</h5>";
    }
    else
        header("Location: /not_found");
    exit;
?>