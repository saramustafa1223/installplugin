$("#title").highlightMe({
    color: "blue",
    padding: "20px",
    marginBottom : "20px",
    textAlign: "center",
    backgroundColor: "lightBlue",
});

$("#change").on("click", function(){
    $("#title").highlightMe({
        color: "red",
        backgroundColor: "black",
        
    });
});