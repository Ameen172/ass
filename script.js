// TASK 40: SWITCH STATEMENT
function runTask40() {
    var choice = prompt("1. Burger\n2. Pizza\n3. Sandwich");
    switch (choice) {
        case "1": alert("You ordered Burger"); break;
        case "2": alert("You ordered Pizza"); break;
        case "3": alert("You ordered Sandwich"); break;
        default: alert("Invalid choice");
    }
}
// TASK 41: WHILE LOOP
function runTask41() {
    var i = 1;
    while (i <= 20) {
        console.log(i);
        i++;
    }
}
// TASK 42: DO WHILE LOOP
function runTask42() {
    var password;
    do {
        password = prompt("Enter password:");
    } while (password !== "12345");

    alert("Correct password!");
}
// TASK 43: EXTERNAL SCRIPT
function runTask43() {
    console.log("Welcome to JavaScript Assignment!");
}
// TASK 44: PREVENT DEFAULT LINK
function runTask44() {
    var link = document.getElementById("myLink");

    link.addEventListener("click", function(event) {
        event.preventDefault();
        alert("Link action prevented!");
    });
}
// TASK 45: CHANGE PARAGRAPH
function runTask45() {
    document.getElementById("myButton").addEventListener("click", function() {
        document.getElementById("myPara").innerHTML = "Text has been changed!";
    });
}
// MINI ASSIGNMENT A: RESTAURANT ORDERING SYSTEM
function miniAssignmentA() {
    var menu = "1. Burger\n2. Pizza\n3. Fries\n4. Exit";
    var choice;

    do {
        choice = prompt(menu);

        switch (choice) {
            case "1": alert("Burger ordered!"); break;
            case "2": alert("Pizza ordered!"); break;
            case "3": alert("Fries ordered!"); break;
            case "4": alert("Thank you!"); break;
            default: alert("Invalid choice!");
        }
    } while (choice !== "4");
}
// TASK 46: MOUSEOVER AND MOUSEOUT
function runTask46() {
    var box = document.getElementById("myBox");

    box.addEventListener("mouseover", function() {
        box.style.backgroundColor = "yellow";
    });

    box.addEventListener("mouseout", function() {
        box.style.backgroundColor = "white";
    });
}
// TASK 47: LIVE INPUT PREVIEW
function runTask47() {
    var input = document.getElementById("myInput");
    var output = document.getElementById("output");

    input.addEventListener("input", function() {
        output.innerHTML = input.value;
    });
}
// TASK 48: FOCUS AND BLUR VALIDATION
function runTask48() {
    var input = document.getElementById("username");

    input.addEventListener("focus", function() {
        input.style.backgroundColor = "lightyellow";
    });

    input.addEventListener("blur", function() {
        if (input.value === "") {
            alert("Username is required!");
        }
        input.style.backgroundColor = "white";
    });
}
// TASK 49: READ FORM VALUES
function runTask49() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;

    alert("Name: " + name + "\nEmail: " + email);
}
// TASK 50: SET INPUT VALUE
function runTask50() {
    document.getElementById("myInput").value = "Hello JavaScript";
} 
// MINI ASSIGNMENT B: REGISTRATION FORM
function miniAssignmentB() {
    var name = document.getElementById("regName").value;
    var email = document.getElementById("regEmail").value;

    if (name === "" || email === "") {
        alert("Please fill all fields!");
    } else {
        document.getElementById("result").innerHTML =
            "Registration Successful!<br>Name: " + name +
            "<br>Email: " + email;
    }
}
// TASK 51: READ AND SET PARAGRAPH
function runTask51() {
    var para = document.getElementById("para");
    console.log(para.innerHTML);
    para.innerHTML = "New paragraph text";
}
// TASK 52: MULTIPLE PARAGRAPHS
function runTask52() {
    var paragraphs = document.getElementsByTagName("p");

    for (var i = 0; i < paragraphs.length; i++) {
        paragraphs[i].style.color = "blue";
    }
}
// TASK 53: DOM SELECTORS
function runTask53() {
    var heading = document.getElementById("heading");
    var items = document.getElementsByClassName("item");

    heading.style.color = "red";

    for (var i = 0; i < items.length; i++) {
        items[i].style.color = "green";
    }
}
// TASK 54: FINDING CHILDREN
function runTask54() {
    var parent = document.getElementById("parent");
    console.log(parent.children);
}
// TASK 55: FINDING SIBLINGS
function runTask55() {
    var element = document.getElementById("child");
    console.log(element.nextElementSibling);
    console.log(element.previousElementSibling);
}
// MINI ASSIGNMENT C: DYNAMIC FAQ
function miniAssignmentC() {
    var questions = document.querySelectorAll(".question");

    questions.forEach(function(question) {
        question.addEventListener("click", function() {
            var answer = question.nextElementSibling;

            if (answer.style.display === "block") {
                answer.style.display = "none";
            } else {
                answer.style.display = "block";
            }
        });
    });
}
// TASK 56: FINDING PARENTS
function runTask56() {
    var child = document.getElementById("child");
    console.log(child.parentElement);
}
// TASK 57: PRODUCT CARD PARENT
function runTask57() {
    var button = document.getElementById("buyButton");
    var productCard = button.parentElement;

    console.log(productCard);
}
// TASK 58: CHILDNODES VS CHILDREN
function runTask58() {
    var parent = document.getElementById("parent");

    console.log("Child Nodes:", parent.childNodes);
    console.log("Children:", parent.children);
}
// TASK 59: NAV SIBLINGS
function runTask59() {
    var items = document.querySelectorAll("nav li");

    items.forEach(function(item) {
        item.addEventListener("click", function() {
            items.forEach(function(element) {
                element.style.backgroundColor = "";
            });

            item.style.backgroundColor = "yellow";
        });
    });
}
// TASK 60: DOM TRAVERSAL UPDATE
function runTask60() {
    var child = document.getElementById("child");
    var parent = child.parentElement;

    parent.style.backgroundColor = "lightblue";
    child.innerHTML = "Updated using DOM traversal";
}
// MINI ASSIGNMENT D: DYNAMIC PRODUCT LIST
function miniAssignmentD() {
    var products = ["Mobile", "Laptop", "Keyboard"];
    var cart = [];

    var container = document.getElementById("products");

    products.forEach(function(product) {
        var card = document.createElement("div");
        var button = document.createElement("button");

        card.innerHTML = product + " ";

        button.innerHTML = "Add to Cart";

        button.onclick = function() {
            cart.push(product);
            document.getElementById("cart").innerHTML =
                "Cart: " + cart.join(", ");
        };

        card.appendChild(button);
        container.appendChild(card);
    });
}