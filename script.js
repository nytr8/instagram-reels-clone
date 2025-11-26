let reels = document.querySelector(".reels");

const simpleReelsData = [
  {
    videoUrl: "videos/video1.mp4",
    caption: "Lost in the moment. Finding beauty everywhere. 🌅",
    username: "photography_vibes",
    profilePicUrl:
      "https://plus.unsplash.com/premium_photo-1667520043080-53dcca77e2aa?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    likes: "3.4K",
    isFollowed: true,
    isLiked: false,
  },
  {
    videoUrl: "videos/video2.mp4",
    caption: "Life is better when you're laughing. Sound on! 😂",
    username: "daily_hacks",
    profilePicUrl:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=720&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    likes: "12.1K",
    isFollowed: false,
    isLiked: true,
  },
  {
    videoUrl: "videos/video3.mp4",
    caption: "Testing out the new phone camera—thoughts? #tech",
    username: "tech_reviews",
    profilePicUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    likes: "5.2K",
    isFollowed: true,
    isLiked: true,
  },
  {
    videoUrl: "videos/video4.mp4",
    caption: "Can't wait for the weekend. What are your plans? ☕",
    username: "bookworm_shelves",
    profilePicUrl:
      "https://images.unsplash.com/photo-1611601322175-ef8ec8c85f01?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    likes: "1.9K",
    isFollowed: false,
    isLiked: false,
  },
  {
    videoUrl: "videos/video5.mp4",
    caption: "The perfect recipe for a cozy night in. Check link in bio! 🍕",
    username: "foodie_adventures",
    profilePicUrl:
      "https://plus.unsplash.com/premium_photo-1707932495000-5748b915e4f2?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    likes: "8.8K",
    isFollowed: true,
    isLiked: false,
  },
];
let cluster = "";

simpleReelsData.forEach((elem, idx) => {
  cluster += ` <div class="container" id=${idx}>
                <video autoplay muted loop class="reel-video">
                    <source src="${elem.videoUrl}" type="video/mp4">
                </video>
                <div class="side-features">
                    <div class="icons-divs">
                        <div class="icons like-div" id=${idx}>
                        ${
                          elem.isLiked
                            ? ' <i class="ri-heart-line" ></i>'
                            : '<i class="ri-heart-fill like" ></i>'
                        }
                           
                            <p>${elem.likes}</p>

                        </div>
                        <div class="icons">
                            <i class="ri-chat-1-line"></i>
                            <p>50000</p>
                        </div>
                        <div class="icons">
                            <i class="ri-send-plane-fill"></i>
                            <p>89456</p>

                        </div>
                        <div class="icons">
                            <i class="ri-bookmark-line"></i>
                        </div>
                        <div class="icons circles">
                            <i class="ri-circle-fill"></i>
                            <i class="ri-circle-fill"></i>
                            <i class="ri-circle-fill"></i>
                        </div>
                    </div>

                </div>
                <div class="bottom-features">
                    <div class="profile">
                        <img src="${elem.profilePicUrl}"
                            alt="#">
                        <h3>${elem.username}</h3>
                        <i class="ri-circle-fill"></i>
                        <button>${
                          elem.isFollowed ? "Followed" : "follow"
                        }</button>
                    </div>
                    <div class="about-div">
                        <p>${elem.caption}</p>
                        <i class="ri-circle-fill"></i><i class="ri-circle-fill"></i><i
                            class="ri-circle-fill"></i><span>more</span>
                    </div>
                    <div class="song-div">
                        <i class="ri-music-2-fill"></i><span style="margin-left: 10px;">original audio ..</span>
                    </div>
                </div>
            </div>`;
});
reels.innerHTML = cluster;

reels.addEventListener("click", (evnt) => {
  console.log(evnt);
});
