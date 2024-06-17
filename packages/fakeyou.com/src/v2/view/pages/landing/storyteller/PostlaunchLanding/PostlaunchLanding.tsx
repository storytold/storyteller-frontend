import { Button } from "components/common";
import React, { useEffect, useState } from "react";

interface PostlaunchLandingProps {
  // Define props here
}

export default function PostlaunchLanding(props: PostlaunchLandingProps) {
  const [imageHeight, setImageHeight] = useState("100vh");

  useEffect(() => {
    const updateImageSize = () => {
      const headerHeight =
        document.querySelector(".header-container")?.clientHeight || 0;
      const topPadding = 20;
      const bottomPadding = 30;
      const windowHeight = window.innerHeight;
      const availableHeight =
        windowHeight - headerHeight - topPadding - bottomPadding;
      setImageHeight(`${availableHeight}px`);
    };

    window.addEventListener("resize", updateImageSize);

    // Initial setup
    updateImageSize();

    // Cleanup listener
    return () => window.removeEventListener("resize", updateImageSize);
  }, []);

  return (
    <>
      <div
        style={{ minHeight: "200vh", display: "flex", flexDirection: "column" }}
      >
        <div className="h-100 position-fixed w-100">
          <div
            className="header-container text-center d-flex flex-column align-items-center justify-content-center"
            style={{ paddingTop: "65px" }}
          >
            <h1 className="display-1 fw-bold mt-2">Create Your Own Movie</h1>
            <p className="lead fw-medium fs-4 opacity-75">
              Effortlessly create your movie in any style you want.
            </p>
            <Button label="Enter Storyteller Studio" className="mt-4" />
          </div>
          <div
            style={{
              flexGrow: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "24px 0",
            }}
          >
            <div
              className="d-flex justify-content-center align-items-center position-relative"
              style={{ width: "100%", maxHeight: imageHeight }}
            >
              <video
                src="/videos/landing/landing_dummy_video.mp4"
                className="position-absolute rounded"
                style={{ height: "44.5%", top: "24.5%" }}
                autoPlay={true}
                controls={false}
                muted={true}
                loop={true}
              ></video>
              <img
                src="/images/landing/storyteller/Laptop_Storyteller.png"
                alt="Laptop"
                style={{
                  maxHeight: imageHeight,
                  objectFit: "contain",
                  width: "auto",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
