import React, { useRef } from "react";
import { useInView } from "framer-motion";
import { IconDefinition } from "@fortawesome/fontawesome-common-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface FeatureTitleProps {
  title: string;
  description: string;
  icon: IconDefinition;
}

export default function FeatureTitle({
  title,
  description,
  icon,
}: FeatureTitleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  return (
    <div ref={ref} style={{ paddingBottom: "120px" }}>
      <div
        style={{
          padding: "2.5rem",
          transition: "all 0.25s",
          opacity: !isInView ? 0.2 : 1,
          transform: !isInView ? "scale(0.90)" : "scale(1)",
          backgroundColor: "#242433",
          border: !isInView
            ? "2px solid rgba(255, 255, 255, 0.04)"
            : "2px solid #e66462",
          borderRadius: "1rem",
        }}
      >
        <h2 className="fs-2 fw-bold mb-4">
          <FontAwesomeIcon icon={icon} className="me-3" />
          {title}
        </h2>
        <p className="opacity-75" style={{ fontSize: "18px" }}>
          {description}
        </p>
      </div>
    </div>
  );
}
