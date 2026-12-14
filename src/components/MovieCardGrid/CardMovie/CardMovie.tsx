import { Bookmark, Heart, X } from "lucide-react";
import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../../features/auth/authContext";
import {
  isFavorite,
  isInWatchLater,
  toggleFavorite,
  toggleWatchLater,
} from "../../../pages/auth/authStorage";
import { paths } from "../../../routes";
import { cardContent } from "./CardMovie.content";
import "./CardMovie.css";

export type CardMovie = {
  id: number;
  title: string;
  overview: string;
  posterUrl: string | null;
  language: string;
  voteAverage: number | null;
  voteCount: number | null;
  popularity: number | null;
  releaseDate: string;
};

type AuthPromptAction = "favourite" | "watchLater";

type CardMovieProps = {
  movie: CardMovie;
};

export const CardMovie = ({ movie }: CardMovieProps) => {
  const [failedPosterUrl, setFailedPosterUrl] = useState<string | null>(null);
  const [authPrompt, setAuthPrompt] = useState<AuthPromptAction | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const { session } = useAuth();
  const [isFavourite, setIsFavourite] = useState(
    () => !!session && isFavorite(session.email, movie.id),
  );
  const [isWatchLater, setIsWatchLater] = useState(
    () => !!session && isInWatchLater(session.email, movie.id),
  );
  const posterUrl =
    movie.posterUrl !== failedPosterUrl ? movie.posterUrl : null;

  const openDialog = () => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  };

  const handleFavourite = () => {
    if (!session) {
      setAuthPrompt("favourite");
      return;
    }
    setIsFavourite(toggleFavorite(session.email, movie.id));
  };

  const handleWatchLater = () => {
    if (!session) {
      setAuthPrompt("watchLater");
      return;
    }
    setIsWatchLater(toggleWatchLater(session.email, movie.id));
  };

  return (
    <>
      <article
        className="movie-card"
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-label={cardContent.details.open(movie.title)}
        onClick={openDialog}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openDialog();
          }
        }}
      >
        <div className="movie-card__poster">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={cardContent.poster.alt(movie.title)}
              onError={() => setFailedPosterUrl(posterUrl)}
            />
          ) : (
            <span>{cardContent.poster.unavailable}</span>
          )}
        </div>
        <div className="movie-card__info">
          <h2>{movie.title}</h2>
          <dl>
            <div>
              <dt>{cardContent.metadata.language}</dt>
              <dd>{movie.language}</dd>
            </div>
            <div>
              <dt>{cardContent.metadata.voteAverage}</dt>
              <dd>
                {movie.voteAverage === null
                  ? cardContent.metadata.unrated
                  : movie.voteAverage.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt>{cardContent.metadata.voteCount}</dt>
              <dd>
                {movie.voteCount === null
                  ? cardContent.metadata.unavailable
                  : movie.voteCount.toLocaleString()}
              </dd>
            </div>
            <div>
              <dt>{cardContent.metadata.popularity}</dt>
              <dd>
                {movie.popularity === null
                  ? cardContent.metadata.unavailable
                  : movie.popularity.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt>{cardContent.metadata.releaseDate}</dt>
              <dd>{movie.releaseDate}</dd>
            </div>
          </dl>
        </div>
      </article>
      <dialog
        ref={dialogRef}
        className="movie-dialog"
        aria-labelledby={`movie-dialog-title-${movie.id}`}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            dialogRef.current?.close();
          }
        }}
      >
        <div className="movie-dialog__content">
          <button
            className="movie-dialog__close"
            type="button"
            aria-label={cardContent.details.close}
            onClick={() => dialogRef.current?.close()}
          >
            <X size={18} aria-hidden="true" />
            {cardContent.details.closeButton}
          </button>
          <div className="movie-dialog__poster">
            {posterUrl ? (
              <img src={posterUrl} alt={cardContent.poster.alt(movie.title)} />
            ) : (
              <span>{cardContent.poster.unavailable}</span>
            )}
          </div>
          <div className="movie-dialog__info">
            <h2 id={`movie-dialog-title-${movie.id}`}>{movie.title}</h2>
            <dl>
              <div>
                <dt>{cardContent.metadata.language}</dt>
                <dd>{movie.language}</dd>
              </div>
              <div>
                <dt>{cardContent.metadata.voteAverage}</dt>
                <dd>
                  {movie.voteAverage === null
                    ? cardContent.metadata.unrated
                    : movie.voteAverage.toFixed(1)}
                </dd>
              </div>
              <div>
                <dt>{cardContent.metadata.releaseDate}</dt>
                <dd>{movie.releaseDate}</dd>
              </div>
            </dl>
            <p className="movie-dialog__overview">
              {movie.overview || cardContent.details.overviewUnavailable}
            </p>
            <div
              className="movie-dialog__actions"
              role="group"
              aria-label={cardContent.actions.label}
            >
              <button
                className="movie-dialog__action"
                type="button"
                aria-pressed={isFavourite}
                onClick={handleFavourite}
              >
                <Heart
                  size={18}
                  aria-hidden="true"
                  fill={isFavourite ? "currentColor" : "none"}
                />
                {cardContent.actions.favourite}
              </button>
              <button
                className="movie-dialog__action"
                type="button"
                aria-pressed={isWatchLater}
                onClick={handleWatchLater}
              >
                <Bookmark
                  size={18}
                  aria-hidden="true"
                  fill={isWatchLater ? "currentColor" : "none"}
                />
                {cardContent.actions.watchLater}
              </button>
            </div>
            {authPrompt && (
              <section
                className="movie-dialog__auth-prompt"
                aria-label={cardContent.authPrompt.label}
              >
                <p role="status">
                  {cardContent.authPrompt.message(
                    authPrompt === "favourite"
                      ? cardContent.authPrompt.favouritesDestination
                      : cardContent.authPrompt.watchLaterDestination,
                  )}
                </p>
                <p>{cardContent.authPrompt.accountQuestion}</p>
                <div
                  className="movie-dialog__actions"
                  role="group"
                  aria-label={cardContent.authPrompt.choices}
                >
                  <button
                    className="movie-dialog__action"
                    type="button"
                    onClick={() => navigate(paths.auth)}
                  >
                    {cardContent.authPrompt.signIn}
                  </button>
                  <button
                    className="movie-dialog__action"
                    type="button"
                    onClick={() => navigate(`${paths.auth}?mode=signup`)}
                  >
                    {cardContent.authPrompt.createAccount}
                  </button>
                  <button
                    className="movie-dialog__action movie-dialog__action--secondary"
                    type="button"
                    onClick={() => setAuthPrompt(null)}
                  >
                    {cardContent.authPrompt.cancel}
                  </button>
                </div>
              </section>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
};
