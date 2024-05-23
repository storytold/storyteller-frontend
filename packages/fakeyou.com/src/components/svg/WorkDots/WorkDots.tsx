import React from "react";
import { a, useTransition } from "@react-spring/web";
import { basicTransition } from "resources";

type Label = string | number;

interface Props {
  debug?: boolean;
  labels: Label[];
  index: number;
}

export default function WorkDots({ debug, labels = [], index }: Props) {
  const transitions = useTransition(index, basicTransition({}));

  if (debug) console.log("WorkDots ... Debug", index);

  return transitions((style: any, i: number, state: any) => {
    // let isLeaving = state.phase === "leave";
    const content = (txt: Label) => {
      return (
        <a.div
          {...{
            className: "fy-workdots-label",
            style: {
              ...style,
              // ...(isLeaving ? { right: ".25rem" } : {}),
              right: ".5rem",
              // float: "right",
              // ...(isLeaving ? { color: "#000" } : {}),
              // minWidth: "fit-content",
              // position: isLeaving ? "absolute" : "",
            },
          }}
        >
          {txt !== undefined ? (
            txt
          ) : (
            <svg {...{ className: "fy-workdots" }}>
              <circle cx="2" cy="8" r="2" />
              <circle cx="8" cy="8" r="2" />
              <circle cx="14" cy="8" r="2" />
            </svg>
          )}
        </a.div>
      );
    };
    return [content(""), ...labels.map((label: Label, i) => content(label))][i];
  });
}
