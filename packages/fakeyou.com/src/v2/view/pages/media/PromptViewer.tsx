import React, { useState } from "react";
import { Button, Panel } from "components/common";
import { faCopy } from "@fortawesome/pro-solid-svg-icons";
import { STYLES_BY_KEY } from "common/StyleOptions";

interface Props {
  negativePrompt?: string;
  positivePrompt?: string;
  styleName?: string;
}

export default function PromptViewer({
  negativePrompt,
  positivePrompt,
  styleName,
}: Props) {
  const [copyPositiveButtonText, setCopyPositiveButtonText] = useState("Copy");
  const [copyNegativeButtonText, setCopyNegativeButtonText] = useState("Copy");

  const copyToClipboard = async (
    text: string,
    copyTextSet: React.Dispatch<React.SetStateAction<string>>
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      copyTextSet("Copied!");
      setTimeout(() => copyTextSet("Copy"), 2000); // Change back after 2 seconds
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <>
      {positivePrompt && (
        <Panel padding={true} className="mt-3">
          <div className="d-flex gap-3 align-items-center mb-2">
            <h6 className="fw-semibold mb-0 flex-grow-1">Prompt</h6>
            <Button
              icon={faCopy}
              onClick={() =>
                copyToClipboard(positivePrompt || "", setCopyPositiveButtonText)
              }
              label={copyPositiveButtonText}
              variant="link"
              className="fs-7"
            />
          </div>
          <div className="panel-inner p-2 rounded">
            <p className="fs-7">{positivePrompt}</p>
          </div>

          {negativePrompt && (
            <>
              <div className="d-flex gap-3 align-items-center mb-2 mt-3">
                <h6 className="fw-semibold mb-0 flex-grow-1">
                  Negative Prompt
                </h6>
                <Button
                  icon={faCopy}
                  onClick={() =>
                    copyToClipboard(
                      negativePrompt || "",
                      setCopyNegativeButtonText
                    )
                  }
                  label={copyNegativeButtonText}
                  variant="link"
                  className="fs-7"
                />
              </div>
              <div className="panel-inner p-2 rounded">
                <p className="fs-7">{negativePrompt}</p>
              </div>
            </>
          )}

          {styleName && (
            <>
              <div className="d-flex gap-3 align-items-center mb-2 mt-3">
                <h6 className="fw-semibold mb-0 flex-grow-1">Style Name</h6>
              </div>
              <div className="panel-inner p-2 rounded">
                <p className="fs-7">{STYLES_BY_KEY.get(styleName)?.label}</p>
              </div>
            </>
          )}
        </Panel>
      )}
    </>
  );
}
