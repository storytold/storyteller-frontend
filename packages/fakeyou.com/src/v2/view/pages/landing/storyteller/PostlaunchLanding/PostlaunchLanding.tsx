import {
  Website,
  WebsiteConfig,
} from "@storyteller/components/src/env/GetWebsite";
import { usePrefixedDocumentTitle } from "common/UsePrefixedDocumentTitle";
import { Button } from "components/common";
import { useDomainConfig } from "context/DomainConfigContext";
import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import PrelaunchLanding from "../PrelaunchLanding/PrelaunchLanding";
import { SessionWrapper } from "@storyteller/components/src/session/SessionWrapper";

interface PostlaunchLandingProps {
  sessionWrapper: SessionWrapper;
}

export default function PostlaunchLanding(props: PostlaunchLandingProps) {
  const [imageHeight, setImageHeight] = useState("100vh");
  const domain: WebsiteConfig = useDomainConfig();

  const webpageTitle =
    domain.website === Website.FakeYou
      ? "FakeYou Celebrity Voice Generator"
      : "AI Creation Engine";

  usePrefixedDocumentTitle(webpageTitle);

  useEffect(() => {
    const updateImageSize = () => {
      const headerHeight =
        document.querySelector(".header-container")?.clientHeight || 0;
      const topPadding = 20;
      const bottomPadding = 50;
      const windowHeight = window.innerHeight;
      const availableHeight =
        windowHeight - headerHeight - topPadding - bottomPadding;
      setImageHeight(`${availableHeight}px`);
    };

    window.addEventListener("resize", updateImageSize);

    updateImageSize();

    return () => window.removeEventListener("resize", updateImageSize);
  }, []);

  const [isSmallScreen, setIsSmallScreen] = useState(window.innerHeight > 1000);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerHeight > 1000);
    };

    window.addEventListener("resize", handleResize);

    // Cleanup listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  let scaleFactor;
  if (isSmallScreen) {
    scaleFactor = 4;
  } else {
    scaleFactor = 5;
  }

  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const scaleFull = useTransform(scrollYProgress, [0, 1], [1, scaleFactor]);
  const opacityLaptop = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const opacityTitle = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const opacityOverlay = useTransform(scrollYProgress, [0.6, 1], [0, 1]);

  return (
    <div>
      <div
        ref={container}
        style={{
          height: "150vh",
          position: "relative",
        }}
      >
        <div
          className="vh-100 w-100"
          style={{ position: "sticky", top: 0, overflow: "hidden" }}
        >
          <motion.div
            className="header-container text-center d-flex flex-column align-items-center justify-content-center"
            style={{ paddingTop: "65px", opacity: opacityTitle }}
          >
            <h1 className="display-1 fw-bold mt-4">Control Your Own Movie</h1>
            <p className="lead fw-medium fs-4 opacity-75">
              Effortlessly create your movie in any style you want.
            </p>
            <Button label="Enter Storyteller Studio" className="mt-4" />
          </motion.div>
          <div
            style={{
              flexGrow: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "32px 0",
            }}
          >
            <motion.div
              className="d-flex justify-content-center align-items-center position-relative"
              style={{
                width: "100%",
                maxHeight: imageHeight,
                scale: scaleFull,
                zIndex: 10,
              }}
            >
              <video
                src="/videos/landing/landing_dummy_video.mp4"
                className="position-absolute rounded"
                style={{
                  height: "44.5%",
                  top: "24.5%",
                  zIndex: 10,
                }}
                autoPlay={true}
                controls={false}
                muted={true}
                loop={true}
              />
              <motion.div
                className="position-absolute rounded"
                style={{
                  width: "28.7%",
                  height: "44.5%",
                  top: "24.5%",
                  zIndex: 11,
                  backgroundColor: "rgba(0, 0, 0, 0.6)",
                  opacity: opacityOverlay,
                }}
              />
              <motion.img
                src="/images/landing/storyteller/Laptop_Storyteller.png"
                alt="Laptop"
                style={{
                  maxHeight: imageHeight,
                  objectFit: "contain",
                  width: "auto",
                  opacity: opacityLaptop,
                }}
              />
            </motion.div>
          </div>
        </div>
        <div className="position-absolute w-100" style={{ bottom: "200px" }}>
          <div className="d-flex flex-column justify-content-center align-items-center w-100">
            <div>
              <h2 className="display-4 fw-bold mt-4">Your AI 3D engine</h2>
              <p className="lead fw-medium fs-5 opacity-75">
                Turn your creative ideas into stunning visuals, by simply
                building a 3D scene and generate.
              </p>
              <Button label="Enter Storyteller Studio" className="mt-4" />
            </div>
          </div>
        </div>
      </div>
      {/* Section 2 */}
      <div style={{ marginTop: "-80px" }}>
        <PrelaunchLanding sessionWrapper={props.sessionWrapper} />
      </div>
    </div>
  );
}
