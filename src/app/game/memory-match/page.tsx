"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import styled from "styled-components";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { EmojiSvg } from "@/components/icons/EmojiSvg";
import { HeartSvg } from "@/components/icons/GamificationIcons";
import { toRomaji } from "wanakana";
import { useProgress } from "@/context/ProgressContext";
import { useDeviceMode } from "@/context/DeviceModeContext";
import { HIRAGANA_GRID, KATAKANA_GRID, KanaItem } from "@/data/kana";
import Link from "next/link";

const FALLBACK_HIRAGANA = HIRAGANA_GRID.filter(
  (item): item is KanaItem => item !== null,
).map((item) => item.char);

const FALLBACK_KATAKANA = KATAKANA_GRID.filter(
  (item): item is KanaItem => item !== null,
).map((item) => item.char);

const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.5rem 2rem;
  min-height: 90vh;
  background: radial-gradient(
    circle at center,
    rgba(245, 158, 11, 0.05) 0%,
    transparent 70%
  );

  @media (max-width: 1024px) {
    padding: 1rem 1rem 96px 1rem;
  }

  @media (max-width: 640px) {
    padding: 0.75rem 0.5rem 96px 0.5rem;
  }
`;

const BreadcrumbWrapper = styled.div`
  width: 100%;
`;

const ContentWrapper = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Header = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
  margin-bottom: 2rem;
  max-width: 800px;

  @media (max-width: 600px) {
    justify-content: center;
  }
`;

const TitleBadge = styled.div`
  font-size: 1.1rem;
  font-weight: 700;
  color: #f59e0b; /* Amber 500 */
  background: rgba(245, 158, 11, 0.1);
  padding: 0.5rem 1.25rem;
  border-radius: 999px;
  border: 1px solid rgba(245, 158, 11, 0.2);
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const RefreshButton = styled.button<{ $isRefreshing?: boolean }>`
  background: transparent;
  border: none;
  cursor: pointer;
  color: #f59e0b;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 50%;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background: rgba(245, 158, 11, 0.2);
    transform: scale(1.1);
  }

  ${({ $isRefreshing }) =>
    $isRefreshing &&
    `
    transform: rotate(360deg) scale(1.1);
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  `}

  svg {
    width: 18px;
    height: 18px;
  }
`;

const GameBoard = styled.div`
  background: var(--surface);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 32px;
  border: 1px solid var(--border);
  padding: 3rem;
  width: 100%;
  max-width: 800px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);

  @media (max-width: 600px) {
    padding: 1.5rem;
    border-radius: 24px;
  }
`;

const LessonHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 800px;
  margin-bottom: 2rem;
  gap: 1rem;
`;

const CloseLessonBtn = styled(Link)`
  color: var(--text-secondary);
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: var(--foreground);
  }
`;

const LessonProgressBarContainer = styled.div`
  flex: 1;
  height: 16px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 99px;
  overflow: hidden;
  border: 1px solid var(--border);
`;

const LessonProgressBarFill = styled.div<{ $percent: number }>`
  width: ${({ $percent }) => $percent}%;
  height: 100%;
  background: linear-gradient(90deg, #10b981 0%, #059669 100%);
  border-radius: 99px;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.3);
`;

const LessonHearts = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 1.1rem;
  font-weight: 800;
  color: #ef4444;
  white-space: nowrap;
`;

const StatsRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 2rem;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-secondary);

  @media (max-width: 600px) {
    font-size: 1rem;
    margin-bottom: 1.5rem;
  }
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  inline-size: 100%;

  @media (max-width: 600px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.5rem;
  }
`;

const CardContainer = styled.button<{
  $isFlipped: boolean;
  $isMatched: boolean;
}>`
  position: relative;
  display: block;
  inline-size: 100%;
  aspect-ratio: 1 / 1;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 16px;
  perspective: 1000px;
  cursor: ${({ $isMatched }) => ($isMatched ? "default" : "pointer")};
  opacity: ${({ $isMatched }) => ($isMatched ? 0.5 : 1)};
  transition: opacity 0.3s ease;

  &:focus-visible {
    outline: 3px solid #f59e0b;
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    border-radius: 8px;
  }
`;

const CardInner = styled.div<{ $isFlipped: boolean }>`
  position: absolute;
  inset: 0;
  transition: transform 0.6s;
  transform-style: preserve-3d;
  transform: ${({ $isFlipped }) =>
    $isFlipped ? "rotateY(180deg)" : "rotateY(0)"};
`;

const CardFace = styled.div`
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-weight: 800;
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);

  @media (max-width: 600px) {
    font-size: 1.75rem;
    border-radius: 8px;
    border-width: 1px;
  }
`;

const CardFront = styled(CardFace)`
  background: linear-gradient(
    135deg,
    rgba(245, 158, 11, 0.1) 0%,
    rgba(245, 158, 11, 0.2) 100%
  );
  border: 2px solid rgba(245, 158, 11, 0.3);
  color: transparent;

  &::before {
    content: "?";
    color: #f59e0b;
    font-size: 2.5rem;
    font-weight: 900;
    opacity: 0.5;

    @media (max-width: 600px) {
      font-size: 1.5rem;
    }
  }

  @media (max-width: 600px) {
    border-width: 1px;
  }
`;

const CardBack = styled(CardFace)<{
  $type: "hiragana" | "katakana";
  $isMatched: boolean;
}>`
  background: var(--background);
  border: 2px solid
    ${({ $isMatched }) => ($isMatched ? "#10b981" : "var(--border)")};
  color: ${({ $isMatched }) => ($isMatched ? "#10b981" : "var(--foreground)")};
  transform: rotateY(180deg);

  ${({ $isMatched, $type }) =>
    !$isMatched &&
    `
    color: ${$type === "hiragana" ? "#3b82f6" : "#ec4899"};
  `}
`;

const Button = styled.button`
  padding: 1rem 3rem;
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
  border: none;
  border-radius: 999px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 10px 15px -3px rgba(245, 158, 11, 0.3);
  margin-top: 2rem;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 20px 25px -5px rgba(245, 158, 11, 0.4);
  }
`;

const GameOverScreen = styled.div`
  text-align: center;
  padding: 2rem 0;
`;

interface Card {
  id: string;
  char: string;
  romaji: string;
  type: "hiragana" | "katakana";
  pairId: number;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryMatchPage() {
  const { deviceMode, isMounted } = useDeviceMode();
  const isMobileView = isMounted && deviceMode === "mobile";

  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showRomaji, setShowRomaji] = useState(false);
  const [gameStatus, setGameStatus] = useState<"playing" | "won" | "lost">(
    "playing",
  );
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lives, setLives] = useState(5);

  const PAIRS_COUNT = isMobileView ? 4 : 8;
  const MAX_MOVES = isMobileView ? 15 : 30;
  const requestIdRef = useRef(0);

  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const buildDeck = useCallback(
    (hiraganaList: string[], katakanaList: string[]) => {
      const totalAvailable = Math.min(
        hiraganaList.length,
        katakanaList.length,
      );
      const indices = Array.from({ length: totalAvailable }, (_, i) => i);
      const shuffledIndices = shuffleArray(indices).slice(0, PAIRS_COUNT);

      const newCards: Card[] = [];
      shuffledIndices.forEach((dictIndex, i) => {
        const hChar = hiraganaList[dictIndex];
        const kChar = katakanaList[dictIndex];
        newCards.push({
          id: `h-${dictIndex}-${i}`,
          char: hChar,
          romaji: toRomaji(hChar),
          type: "hiragana",
          pairId: dictIndex,
          isFlipped: false,
          isMatched: false,
        });
        newCards.push({
          id: `k-${dictIndex}-${i}`,
          char: kChar,
          romaji: toRomaji(kChar),
          type: "katakana",
          pairId: dictIndex,
          isFlipped: false,
          isMatched: false,
        });
      });

      return shuffleArray(newCards);
    },
    [PAIRS_COUNT],
  );

  const generateGame = useCallback(async () => {
    const currentRequestId = ++requestIdRef.current;
    setIsLoading(true);
    setIsRefreshing(true);

    let hiragana = FALLBACK_HIRAGANA;
    let katakana = FALLBACK_KATAKANA;

    try {
      const res = await fetch("/api/kana?type=pairs");
      if (res.ok) {
        const data = await res.json();
        if (
          data &&
          !Array.isArray(data) &&
          Array.isArray(data.hiragana) &&
          Array.isArray(data.katakana) &&
          data.hiragana.length > 0 &&
          data.katakana.length > 0
        ) {
          hiragana = data.hiragana;
          katakana = data.katakana;
        }
      }
    } catch (error) {
      console.warn(
        "Falling back to local kana dataset for Memory Match:",
        error,
      );
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setCards(buildDeck(hiragana, katakana));
        setFlippedIndices([]);
        setMoves(0);
        setMatches(0);
        setLives(5);
        setGameStatus("playing");
        setIsLoading(false);
        setTimeout(() => setIsRefreshing(false), 600);
      }
    }
  }, [buildDeck]);

  useEffect(() => {
    if (!isMounted) return;
    generateGame();
  }, [isMounted, generateGame]);

  const { addExp, recordCharacterActivity } = useProgress();

  const handleCardClick = (index: number) => {
    if (
      gameStatus !== "playing" ||
      flippedIndices.length >= 2 ||
      !cards[index] ||
      cards[index].isFlipped ||
      cards[index].isMatched
    ) {
      return;
    }

    const newFlippedIndices = [...flippedIndices, index];
    setFlippedIndices(newFlippedIndices);

    setCards((prev) =>
      prev.map((card, idx) =>
        idx === index ? { ...card, isFlipped: true } : card,
      ),
    );

    if (newFlippedIndices.length === 2) {
      const newMoves = moves + 1;
      setMoves(newMoves);

      const firstIndex = newFlippedIndices[0];
      const secondIndex = newFlippedIndices[1];

      const firstCard = cards[firstIndex];
      const secondCard = cards[secondIndex];

      if (
        firstCard.pairId === secondCard.pairId &&
        firstCard.type !== secondCard.type
      ) {
        if (recordCharacterActivity) {
          recordCharacterActivity(firstCard.char, "game", true);
          recordCharacterActivity(secondCard.char, "game", true);
        }
        const nextMatches = matches + 1;
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card, idx) =>
              idx === firstIndex || idx === secondIndex
                ? { ...card, isMatched: true }
                : card,
            ),
          );

          setMatches(nextMatches);
          if (nextMatches === PAIRS_COUNT) {
            setGameStatus("won");
            addExp(isMobileView ? 60 : 120);
          } else if (showRomaji && newMoves >= MAX_MOVES) {
            setGameStatus("lost");
          }
          setFlippedIndices([]);
        }, 600);
      } else {
        const nextLives = lives - 1;
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card, idx) =>
              idx === firstIndex || idx === secondIndex
                ? { ...card, isFlipped: false }
                : card,
            ),
          );
          setFlippedIndices([]);

          if (isMobileView) {
            setLives(nextLives);
            if (nextLives <= 0) {
              setGameStatus("lost");
            }
          } else if (showRomaji && newMoves >= MAX_MOVES) {
            setGameStatus("lost");
          }
        }, 1000);
      }
    }
  };

  return (
    <Container>
      <BreadcrumbWrapper>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Games Hub", href: "/game" },
          ]}
          current="Memory Match"
        />
      </BreadcrumbWrapper>

      <ContentWrapper>
        {isMobileView ? (
          <LessonHeader>
            <CloseLessonBtn href="/game" title="Tutup Sesi">
              <EmojiSvg symbol="✕" size={20} />
            </CloseLessonBtn>
            <LessonProgressBarContainer>
              <LessonProgressBarFill
                $percent={matches > 0 ? (matches / PAIRS_COUNT) * 100 : 0}
              />
            </LessonProgressBarContainer>
            <LessonHearts>
              <HeartSvg size={18} /> {lives}
              <RefreshButton
                type="button"
                $isRefreshing={isRefreshing}
                onClick={generateGame}
                title="Acak Ulang Kartu"
                style={{ marginLeft: "0.25rem" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </RefreshButton>
            </LessonHearts>
          </LessonHeader>
        ) : (
          <Header>
            <TitleBadge>
              Memory Match
              <RefreshButton
                $isRefreshing={isRefreshing}
                onClick={generateGame}
                title="Restart Game"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </RefreshButton>
            </TitleBadge>
          </Header>
        )}

        <GameBoard>
          {isLoading ? (
            <div
              style={{
                textAlign: "center",
                padding: "4rem",
                color: "var(--text-secondary)",
              }}
            >
              Loading cards...
            </div>
          ) : gameStatus !== "playing" ? (
            <GameOverScreen>
              <h2
                style={{
                  fontSize: "2.5rem",
                  marginBottom: "1rem",
                  color: gameStatus === "won" ? "#f59e0b" : "#ef4444",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                {gameStatus === "won" ? (
                  <>
                    You Won! <EmojiSvg symbol="🎉" size={34} />
                  </>
                ) : (
                  <>
                    Game Over! <EmojiSvg symbol="😢" size={34} />
                  </>
                )}
              </h2>
              <p
                style={{
                  fontSize: "1.2rem",
                  color: "var(--text-secondary)",
                  marginBottom: "2rem",
                }}
              >
                {gameStatus === "won"
                  ? `Congratulations! You matched all pairs in ${moves} moves.`
                  : "Keep practicing! You can do it next time."}
              </p>
              {gameStatus === "won" && (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "#f59e0b",
                    background: "rgba(245, 158, 11, 0.1)",
                    padding: "0.6rem 1.5rem",
                    borderRadius: "999px",
                    fontWeight: 800,
                    fontSize: "1.25rem",
                    marginBottom: "2rem",
                    border: "1px solid rgba(245, 158, 11, 0.2)",
                    boxShadow: "0 4px 12px rgba(245, 158, 11, 0.1)",
                  }}
                >
                  <EmojiSvg symbol="⭐" size={20} /> +{isMobileView ? 60 : 120}{" "}
                  EXP Gained
                </div>
              )}
              <br />
              <Button onClick={generateGame}>Play Again</Button>
            </GameOverScreen>
          ) : (
            <>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1.5rem",
                  justifyContent: "center",
                }}
              >
                <input
                  type="checkbox"
                  id="showRomaji"
                  checked={showRomaji}
                  onChange={(e) => setShowRomaji(e.target.checked)}
                  disabled={moves > 0}
                  style={{
                    width: "18px",
                    height: "18px",
                    cursor: moves > 0 ? "not-allowed" : "pointer",
                  }}
                />
                <label
                  htmlFor="showRomaji"
                  style={{
                    color: "var(--text-secondary)",
                    fontWeight: 600,
                    cursor: moves > 0 ? "not-allowed" : "pointer",
                  }}
                >
                  Show Romaji letters (Max {MAX_MOVES} moves limit)
                </label>
              </div>
              <StatsRow>
                <div>
                  Moves:{" "}
                  <span
                    style={{
                      color:
                        showRomaji && moves >= Math.max(1, MAX_MOVES - 5)
                          ? "#ef4444"
                          : "#f59e0b",
                    }}
                  >
                    {moves}
                    {showRomaji ? ` / ${MAX_MOVES}` : ""}
                  </span>
                </div>
                <div>
                  Matches:{" "}
                  <span style={{ color: "#10b981" }}>
                    {matches} / {PAIRS_COUNT}
                  </span>
                </div>
              </StatsRow>

              <CardsGrid>
                {cards.map((card, index) => (
                  <CardContainer
                    key={card.id}
                    type="button"
                    aria-label={
                      card.isFlipped || card.isMatched
                        ? `Kartu ${card.char}`
                        : `Kartu tertutup ${index + 1}`
                    }
                    disabled={card.isMatched}
                    $isFlipped={card.isFlipped}
                    $isMatched={card.isMatched}
                    onClick={() => handleCardClick(index)}
                  >
                    <CardInner $isFlipped={card.isFlipped}>
                      <CardFront />
                      <CardBack $type={card.type} $isMatched={card.isMatched}>
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                          }}
                        >
                          <span>{card.char}</span>
                          {showRomaji && (
                            <span
                              style={{
                                fontSize: "1.25rem",
                                marginTop: "0.2rem",
                                color: "var(--text-secondary)",
                                fontWeight: 600,
                              }}
                            >
                              {card.romaji}
                            </span>
                          )}
                        </div>
                      </CardBack>
                    </CardInner>
                  </CardContainer>
                ))}
              </CardsGrid>
            </>
          )}
        </GameBoard>
      </ContentWrapper>
    </Container>
  );
}
