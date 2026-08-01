document.addEventListener("DOMContentLoaded", () => {
  let count = 0;

  // DOM Elements
  const likeBtn = document.getElementById("like-btn");
  const likeCountDisplay = document.getElementById("like-count");
  const messageDisplay = document.getElementById("counter-message");

  // Custom milestone messages
  const milestoneMessages = {
    1: "Thanks for the first like! 🎉",
    5: "High five! You hit 5 likes! 🖐️",
    10: "Awesome! Double digits! 🚀",
    20: "You really love this project! ❤️"
  };

  // Event Listener for Like Button
  likeBtn.addEventListener("click", () => {
    // 1. Increment count
    count++;

    // 2. Update display
    likeCountDisplay.textContent = count;

    // 3. Trigger counter pulse animation
    likeCountDisplay.classList.add("pulse-animation");
    setTimeout(() => {
      likeCountDisplay.classList.remove("pulse-animation");
    }, 400);

    // 4. Update custom message based on milestones
    if (milestoneMessages[count]) {
      messageDisplay.textContent = milestoneMessages[count];
    } else if (count > 20) {
      messageDisplay.textContent = `Wow, ${count} likes! You're incredible! ✨`;
    } else {
      messageDisplay.textContent = "Keep 'em coming!";
    }
  });
});