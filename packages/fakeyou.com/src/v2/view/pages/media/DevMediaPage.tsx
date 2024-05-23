import React, { useState } from "react";
import { useParams } from "react-router-dom";
import moment from "moment";
import {
  ActionButton,
  Button,
  Container,
  TempInput as Input,
  Modal,
  Panel,
  SocialButton,
  Socials,
  Spinner,
} from "components/common";
import { useBookmarks, useMedia, useRatings, useSession } from "hooks";
import { Gravatar } from "@storyteller/components/src/elements/Gravatar";
import { CommentComponent } from "v2/view/_common/comments/CommentComponent";
import MediaVideoComponent from "./MediaVideoComponent";
import "./MediaPage.scss";
import { CreateFeaturedItem } from "@storyteller/components/src/api/featured_items/CreateFeaturedItem";
import { DeleteFeaturedItem } from "@storyteller/components/src/api/featured_items/DeleteFeaturedItem";
import {
  RenameMedia,
  RenameMediaResponse,
} from "@storyteller/components/src/api/media_files/RenameMedia";
import PromptViewer from "./PromptViewer";
import { a, useTransition } from "@react-spring/web";
import { basicTransition } from "resources";

import {
  faArrowRightArrowLeft,
  faCheck,
  faPen,
  faTrash,
  faX,
} from "@fortawesome/pro-solid-svg-icons";

import { faStarShooting } from "@fortawesome/pro-duotone-svg-icons";
import { faStarShooting as faStarShootingOutline } from "@fortawesome/pro-regular-svg-icons";

interface Props {
  value?: any;
}

export enum EditingTitleState {
  closed,
  editing,
  saving,
}

export default function DevMediaPage({ value }: Props) {
  const { token } = useParams<{ token: string }>();
  const [isFeatured, isFeaturedSet] = useState(false);
  const [title, titleSet] = useState("");
  const bookmarks = useBookmarks();
  const ratings = useRatings();
  const { media, prompt, remove } = useMedia({
    mediaToken: token,
    onSuccess: (res: any) => {
      isFeaturedSet(res.is_featured);
      titleSet(res.maybe_title || "Untitled Video");
      ratings.gather({ res, key: "token" });
      bookmarks.gather({ res, key: "token" });
    },
  });
  const { canAccessStudio, canBanUsers, canEditMediaFile, user } = useSession();
  const [editingTitle, editingTitleSet] = useState(EditingTitleState.closed);

  const transitions = useTransition(editingTitle, basicTransition({}));

  const saveTitle = () => {
    editingTitleSet(EditingTitleState.saving);
    RenameMedia(token, {
      name: title,
    }).then((res: RenameMediaResponse) => {
      if (res.success) {
        editingTitleSet(EditingTitleState.closed);
      }
    });
  };

  const canEdit = canEditMediaFile(token);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const closeDeleteModal = () => setIsDeleteModalOpen(false);

  const openDeleteModal = () => setIsDeleteModalOpen(true);

  const deleteMedia = () => remove(!!user?.can_ban_users);

  const fakeVideos = [
    {
      coverImage: "",
      title: "Lorem ipsum",
      creator: "Alfredo Someguy",
    },
    {
      coverImage: "",
      title: "The Quick Brown Fox",
      creator: "Cheese McGee",
    },
    {
      coverImage: "",
      title: "An Anime Video",
      creator: "Georgia Jones",
    },
    {
      coverImage: "",
      title: "Some Other Video",
      creator: "Brain Problems",
    },
    {
      coverImage: "",
      title: "Kachow",
      creator: "Mr Smith",
    },
    {
      coverImage: "",
      title: "Lorem ipsum",
      creator: "Alfredo Someguy",
    },
    {
      coverImage: "",
      title: "Lorem ipsum",
      creator: "Alfredo Someguy",
    },
  ];
  const shareLinks: Socials[] = [
    "x",
    "whatsapp",
    "facebook",
    "reddit",
    "email",
  ];

  return (
    <>
      <Container type="panel" className="mb-5">
        <Panel clear={true} className="py-4 media-page-container d-flex">
          <div
            {...{
              className: "media-page-main-content",
            }}
          >
            <div
              {...{
                className: "media-page-media-content",
              }}
            >
              <MediaVideoComponent mediaFile={media} />
            </div>
            <header>
              {transitions(
                (style: any, yah) =>
                  [
                    <a.div {...{ className: "fy-title-editor", style }}>
                      <div {...{ className: "media-page-title" }}>
                        <h2>{title}</h2>
                        <span>{`Created ${moment(
                          media?.created_at || ""
                        ).fromNow()}`}</span>
                      </div>
                      {canEdit && (
                        <Button
                          {...{
                            icon: faPen,
                            onClick: () => {
                              editingTitleSet(EditingTitleState.editing);
                            },
                            square: true,
                            variant: "secondary",
                          }}
                        />
                      )}
                    </a.div>,
                    <a.div {...{ className: "fy-title-editor", style }}>
                      <Input
                        {...{
                          onChange: (
                            e: React.ChangeEvent<HTMLInputElement>
                          ) => {
                            titleSet(e.target.value);
                          },
                          value: title,
                        }}
                      />{" "}
                      <Button
                        {...{
                          square: true,
                          icon: faCheck,
                          onClick: () => saveTitle(),
                        }}
                      />
                      <Button
                        {...{
                          square: true,
                          icon: faX,
                          onClick: () => {
                            editingTitleSet(EditingTitleState.closed);
                            titleSet(media?.maybe_title || "Untitled video");
                          },
                          variant: "secondary",
                        }}
                      />
                    </a.div>,
                    <a.div
                      {...{
                        className: "fy-title-editor title-editor-spinner",
                        style,
                      }}
                    >
                      <Spinner />
                    </a.div>,
                  ][yah]
              )}
              <div {...{ className: "media-page-file-tools" }}>
                {canEdit && (
                  <Button
                    {...{
                      icon: faTrash,
                      square: true,
                      onClick: openDeleteModal,
                      variant: "danger",
                    }}
                  />
                )}
                {canAccessStudio() && (
                  <Button
                    {...{
                      icon: faArrowRightArrowLeft,
                      label: "Style Transfer",
                      to: `/style-video/${media?.token || ""}`,
                    }}
                  />
                )}
              </div>
            </header>
            <div
              {...{
                className: "media-page-media-details",
              }}
            >
              <div
                {...{
                  className: "media-page-creator",
                }}
              >
                <Gravatar
                  {...{
                    noHeight: true,
                    size: 56,
                  }}
                  username={media?.maybe_creator_user?.username || ""}
                  email_hash={media?.maybe_creator_user?.gravatar_hash || ""}
                  avatarIndex={
                    media?.maybe_creator_user?.default_avatar.image_index || 0
                  }
                  backgroundIndex={
                    media?.maybe_creator_user?.default_avatar.color_index || 0
                  }
                />
                <div
                  {...{
                    className: "media-page-creator-info",
                  }}
                >
                  <h3>{media?.maybe_creator_user?.username || ""}</h3>
                </div>
              </div>
              <div
                {...{
                  className: "media-page-share-container",
                }}
              >
                <div {...{ className: "media-share-label" }}>Share</div>
                <div
                  {...{
                    className: "media-page-share-links",
                  }}
                >
                  {shareLinks.map((social, i) => (
                    <SocialButton
                      {...{
                        hideLabel: true,
                        social,
                        shareUrl: "abc",
                        shareText: "xyz",
                      }}
                    />
                  ))}
                </div>
              </div>
              <div
                {...{
                  className: "media-page-actions-container",
                }}
              >
                <div {...{ className: "media-share-label" }}>Actions</div>
                <div
                  {...{
                    className: "media-page-share-links",
                  }}
                >
                  <ActionButton
                    {...{
                      ...ratings.makeProps({
                        entityToken: token,
                        entityType: "media_file",
                      }),
                      toolTipOff: "Like this",
                      toolTipOn: "Unlike this",
                    }}
                  />
                  <ActionButton
                    {...{
                      ...bookmarks.makeProps({
                        entityToken: token,
                        entityType: "media_file",
                      }),
                      toolTipOff: "Add to bookmarks",
                      toolTipOn: "Remove bookmark",
                    }}
                  />
                  {canBanUsers() && (
                    <ActionButton
                      {...{
                        actionType: "feature",
                        isToggled: isFeatured,
                        labelOff: "Feature",
                        labelOn: "Featured",
                        iconOn: faStarShooting,
                        iconOff: faStarShootingOutline,
                        toggle: () => {
                          (isFeatured
                            ? DeleteFeaturedItem
                            : CreateFeaturedItem)("", {
                            entity_type: "media_file",
                            entity_token: media?.token || "",
                          }).then(() => {
                            isFeaturedSet((current: boolean) => {
                              return !current;
                            });
                          });
                        },
                        toolTipOff: "Feature this",
                        toolTipOn: "Remove from featured",
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
            <PromptViewer
              {...{
                negativePrompt: prompt?.maybe_negative_prompt || "",
                positivePrompt: prompt?.maybe_positive_prompt || "",
                styleName: prompt?.maybe_style_name || "",
              }}
            />
            <div {...{ className: "media-page-comments panel" }}>
              <h5>Comments</h5>
              <CommentComponent
                entityType="media_file"
                entityToken={media?.token || ""}
              />
            </div>
          </div>
          <div
            {...{
              className: "media-page-related-videos",
            }}
          >
            {fakeVideos.map((relatedVideo, i) => (
              <div {...{ className: "media-page-related-item" }}>
                <div
                  {...{
                    className: "media-page-related-cover-image",
                  }}
                ></div>
                <div
                  {...{
                    className: "media-page-related-details",
                  }}
                >
                  <h6>{relatedVideo.title}</h6>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </Container>
      <Modal
        show={isDeleteModalOpen}
        handleClose={closeDeleteModal}
        title="Delete Media"
        content={() => (
          <>{`Are you sure you want to delete this media file? This action cannot be undone.`}</> // replace w/ dynamic later -V
          // <>{`Are you sure you want to delete "${title}"? This action cannot be undone.`}</>
        )}
        onConfirm={deleteMedia}
      />
    </>
  );
}
