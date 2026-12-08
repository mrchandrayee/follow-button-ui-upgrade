(() => {
  const basicButton=document.getElementById("basicFollow");
  const premiumButton=document.getElementById("followBtn");
  const bellButton=document.getElementById("bellBtn");
  const count=document.getElementById("followerCount");
  const premiumCard=document.getElementById("premiumCard");
  const feedback=document.getElementById("feedback");
  const BASE=1245;
  let basicFollowing=false;
  let following=false;
  let notifications=false;

  basicButton.addEventListener("click",()=>{
    basicFollowing=!basicFollowing;
    basicButton.textContent=basicFollowing?"Following":"Follow";
    basicButton.classList.toggle("following",basicFollowing);
    basicButton.setAttribute("aria-pressed",String(basicFollowing));
  });

  premiumButton.addEventListener("click",()=>{
    following=!following;
    premiumButton.textContent=following?"Following":"Follow";
    premiumButton.classList.toggle("following",following);
    premiumButton.setAttribute("aria-pressed",String(following));
    count.textContent=(BASE+(following?1:0)).toLocaleString("en-US");
    count.classList.remove("bump");
    void count.offsetWidth;
    count.classList.add("bump");
    bellButton.classList.toggle("show",following);
    if(!following){
      notifications=false;
      bellButton.classList.remove("notifying");
      bellButton.setAttribute("aria-pressed","false");
      feedback.textContent="You unfollowed Alex Morgan.";
    } else {
      premiumCard.classList.remove("celebrate");
      void premiumCard.offsetWidth;
      premiumCard.classList.add("celebrate");
      feedback.textContent="You are now following Alex Morgan.";
    }
  });

  bellButton.addEventListener("click",()=>{
    if(!following)return;
    notifications=!notifications;
    bellButton.classList.toggle("notifying",notifications);
    bellButton.setAttribute("aria-pressed",String(notifications));
    feedback.textContent=notifications?"Notifications turned on.":"Notifications turned off.";
  });
})();
