$(document).ready( function(){
    $(".accordion-container-header").click(function(){
       const content = $(this).next(".accordion-container-content");
       const header = $(this)
       const activeBtn = content.hasClass("open");
       if(activeBtn){
        return;
    }
       else{
        const scrollHeight = content[0].scrollHeight;
        console.log(scrollHeight)
         //first remove all active class
      $(".accordion-container")
        .find(".accordion-container-content")
        .removeClass("open").css({"max-height": 0})
      $(".accordion-container").find(".accordion-container-header-icons-remove").hide();
      $(".accordion-container").find(".accordion-container-header-icons-add").show();
      content.addClass("open").css({"max-height": scrollHeight + "px"});
    //   content.slideDown(500);
      header.find(".accordion-container-header-icons-add").hide();
      header.find(".accordion-container-header-icons-remove").show();
       }
    })
})