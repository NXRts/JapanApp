"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import styled from "styled-components";
import {
  useTheme,
  themes,
  ThemeColor,
  ThemeMode,
} from "@/context/ThemeContext";
import { useProgress } from "@/context/ProgressContext";
import { useDeviceMode } from "@/context/DeviceModeContext";
import { useLessonLanguage } from "@/context/LessonLanguageContext";
import { useNotifications } from "@/context/NotificationContext";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { EmojiSvg } from "@/components/icons/EmojiSvg";
import { CountryFlagSvg, GemSvg, StreakFireSvg, TrophyColoredSvg } from "@/components/icons/GamificationIcons";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.5rem 2rem;
  min-height: 90vh;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
  position: relative;

  @media (max-width: 1024px) {
    padding: 1rem 1rem 96px 1rem;
    gap: 1.5rem;
  }

  @media (max-width: 640px) {
    padding: 0.75rem 0.5rem 96px 0.5rem;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1040px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (max-width: 768px) {
    gap: 1.25rem;
  }
`;

const PageHeader = styled.div`
  border-bottom: 1px solid var(--border);
  padding-bottom: 1.5rem;

  h1 {
    font-size: 2.25rem;
    font-weight: 900;
    margin: 0 0 0.25rem 0;
    letter-spacing: -0.02em;
    background: linear-gradient(
      135deg,
      var(--foreground) 30%,
      var(--primary) 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  p {
    margin: 0;
    color: var(--text-secondary);
    font-size: 0.95rem;
  }

  @media (max-width: 768px) {
    padding-bottom: 1rem;
    h1 {
      font-size: 1.75rem;
    }
    p {
      font-size: 0.85rem;
    }
  }
`;

const MainLayout = styled.div`
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 2.5rem;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 1rem;
  border-radius: 24px;
  box-shadow: var(--shadow-sm);

  @media (max-width: 768px) {
    flex-direction: row;
    overflow-x: auto;
    padding: 0.4rem;
    border-radius: 16px;
    gap: 0.35rem;
    -webkit-overflow-scrolling: touch;
    justify-content: space-between;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

const TabButton = styled.button<{ $active: boolean }>`
  width: 100%;
  text-align: left;
  padding: 0.85rem 1.25rem;
  border-radius: 14px;
  border: none;
  background: ${(props) => (props.$active ? "var(--primary)" : "transparent")};
  color: ${(props) => (props.$active ? "white" : "var(--text-secondary)")};
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.75rem;

  &:hover {
    color: ${(props) => (props.$active ? "white" : "var(--foreground)")};
    background: ${(props) =>
      props.$active ? "var(--primary)" : "rgba(var(--primary-rgb), 0.06)"};
  }

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  .text-desktop {
    display: inline;
  }

  .text-mobile {
    display: none;
  }

  @media (max-width: 768px) {
    flex: 1;
    justify-content: center;
    white-space: nowrap;
    padding: 0.6rem 0.4rem;
    font-size: 0.8rem;
    gap: 0.25rem;

    svg {
      width: 15px;
      height: 15px;
    }

    .text-desktop {
      display: none;
    }

    .text-mobile {
      display: inline;
    }
  }
`;

const SettingsCard = styled.div`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 28px;
  padding: 2.5rem;
  box-shadow: var(--shadow-md);
  min-height: 480px;
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (max-width: 768px) {
    padding: 1.25rem;
    border-radius: 20px;
    gap: 1.5rem;
    min-height: auto;
  }
`;

const TabHeader = styled.div`
  border-bottom: 1px solid var(--border);
  padding-bottom: 1.25rem;
  margin-bottom: 0.5rem;

  h2 {
    font-size: 1.5rem;
    font-weight: 850;
    margin: 0 0 0.25rem 0;
    color: var(--foreground);
  }

  p {
    margin: 0;
    color: var(--text-secondary);
    font-size: 0.9rem;
  }

  @media (max-width: 768px) {
    padding-bottom: 1rem;
    h2 {
      font-size: 1.25rem;
    }
    p {
      font-size: 0.8rem;
    }
  }
`;

const FormGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  label {
    font-size: 0.88rem;
    font-weight: 750;
    color: var(--foreground);
    letter-spacing: 0.02em;
  }
`;

const FormInput = styled.input`
  width: 100%;
  max-width: 500px;
  padding: 0.85rem 1.25rem;
  border-radius: 14px;
  border: 2px solid var(--border);
  background: var(--background);
  color: var(--foreground);
  font-size: 0.95rem;
  font-family: inherit;
  transition: all 0.2s ease;
  outline: none;

  &:focus {
    border-color: var(--primary);
    background: var(--surface);
    box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
  }

  @media (max-width: 768px) {
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
    border-radius: 12px;
  }
`;

const ToggleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem;
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: 18px;
  gap: 1.5rem;
  transition: border-color 0.2s;

  &:hover {
    border-color: var(--primary-light);
  }

  @media (max-width: 768px) {
    padding: 0.85rem 1rem;
    gap: 0.75rem;
    border-radius: 14px;
  }
`;

const ToggleInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  span.title {
    font-weight: 750;
    color: var(--foreground);
    font-size: 0.95rem;
  }

  span.desc {
    font-size: 0.82rem;
    color: var(--text-secondary);
    line-height: 1.4;
  }

  @media (max-width: 768px) {
    span.title {
      font-size: 0.88rem;
    }
    span.desc {
      font-size: 0.75rem;
    }
  }
`;

const SwitchButton = styled.button<{ $checked: boolean }>`
  width: 52px;
  height: 28px;
  border-radius: 14px;
  background: ${(props) =>
    props.$checked ? "var(--primary)" : "var(--border)"};
  border: none;
  cursor: pointer;
  position: relative;
  transition: background-color 0.25s ease;
  padding: 0;
  flex-shrink: 0;

  &::after {
    content: "";
    position: absolute;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: white;
    top: 4px;
    left: ${(props) => (props.$checked ? "28px" : "4px")};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    transition: left 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  @media (max-width: 768px) {
    width: 46px;
    height: 24px;
    border-radius: 12px;

    &::after {
      width: 16px;
      height: 16px;
      top: 4px;
      left: ${(props) => (props.$checked ? "26px" : "4px")};
    }
  }
`;

const ColorGrid = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;

  @media (max-width: 768px) {
    gap: 0.5rem;
  }
`;

const ColorBtn = styled.button<{ $color: string; $isSelected: boolean }>`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  border: 4px solid
    ${({ $isSelected }) => ($isSelected ? "var(--foreground)" : "transparent")};
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: scale(0.95);
  }

  @media (max-width: 768px) {
    width: 36px;
    height: 36px;
    border-width: 3px;
  }
`;

const ModeBox = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 1.5rem;
  border-radius: 20px;
  border: 2px solid
    ${(props) => (props.$active ? "var(--primary)" : "var(--border)")};
  background: ${(props) =>
    props.$active ? "rgba(var(--primary-rgb), 0.04)" : "var(--background)"};
  color: var(--foreground);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.25s ease;
  font-weight: 750;

  &:hover {
    border-color: var(--primary-light);
    background: rgba(var(--primary-rgb), 0.02);
    transform: translateY(-2px);
  }

  span.icon {
    font-size: 2rem;
  }

  @media (max-width: 768px) {
    padding: 0.75rem;
    gap: 0.35rem;
    font-size: 0.85rem;
    border-radius: 14px;

    span.icon {
      font-size: 1.25rem;
    }
  }
`;

const ModeRow = styled.div`
  display: flex;
  gap: 1.25rem;
  margin-top: 0.5rem;

  @media (max-width: 768px) {
    gap: 0.75rem;
  }
`;

const DangerCard = styled.div`
  background: rgba(244, 63, 94, 0.02);
  border: 1px dashed var(--accent);
  border-radius: 24px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  @media (max-width: 768px) {
    padding: 1.25rem;
    border-radius: 16px;
    gap: 1rem;
  }
`;

const DangerTitle = styled.h4`
  color: var(--accent);
  margin: 0;
  font-size: 1.1rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const DangerButton = styled.button<{ $confirming?: boolean }>`
  padding: 0.85rem 1.75rem;
  border-radius: 14px;
  font-weight: 750;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid var(--accent);
  background: ${(props) =>
    props.$confirming ? "var(--accent)" : "transparent"};
  color: ${(props) => (props.$confirming ? "white" : "var(--accent)")};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  align-self: flex-start;

  &:hover {
    background: var(--accent);
    color: white;
    box-shadow: 0 4px 14px rgba(244, 63, 94, 0.2);
  }

  @media (max-width: 768px) {
    width: 100%;
    align-self: stretch;
    padding: 0.75rem 1.25rem;
    font-size: 0.9rem;
    border-radius: 12px;
  }
`;

const ActionButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  border-top: 1px solid var(--border);
  padding-top: 1.75rem;
  margin-top: auto;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    gap: 0.75rem;
    padding-top: 1.25rem;
  }
`;

const CancelButton = styled.button`
  padding: 0.85rem 1.75rem;
  border-radius: 14px;
  font-weight: 700;
  font-size: 0.95rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--foreground);

  &:hover {
    background: rgba(var(--primary-rgb), 0.02);
    border-color: var(--text-secondary);
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 0.75rem 1.25rem;
    font-size: 0.9rem;
    border-radius: 12px;
  }
`;

const SaveButton = styled.button`
  padding: 0.85rem 2rem;
  border-radius: 14px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid var(--primary);
  background: linear-gradient(
    135deg,
    var(--primary) 0%,
    var(--primary-dark) 100%
  );
  color: white;
  box-shadow: 0 4px 14px rgba(79, 70, 229, 0.25);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(79, 70, 229, 0.35);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 0.75rem 1.25rem;
    font-size: 0.9rem;
    border-radius: 12px;
  }
`;

const SectionTitle = styled.label`
  font-size: 0.88rem;
  font-weight: 750;
  color: var(--foreground);
  margin-bottom: 1rem;
  display: block;

  @media (max-width: 768px) {
    font-size: 0.82rem;
    margin-bottom: 0.75rem;
  }
`;

const ToggleList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media (max-width: 768px) {
    gap: 0.75rem;
  }
`;

const SubDescription = styled.span`
  font-size: 0.82rem;
  color: var(--text-secondary);

  @media (max-width: 768px) {
    font-size: 0.75rem;
  }
`;

const DangerDesc = styled.p`
  margin: 0;
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
`;

const Toast = styled(motion.div)`
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: #1e293b;
  border: 1px solid var(--border);
  color: white;
  padding: 1rem 2rem;
  border-radius: 16px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
  font-size: 0.95rem;
`;

export default function SettingsPage() {
  const { color, setColor, mode, setMode, saveTheme } = useTheme();
  const { resetProgress } = useProgress();
  const { deviceMode, setDeviceMode } = useDeviceMode();
  const { lessonLanguage, setLessonLanguage } = useLessonLanguage();

  // Track original settings to allow cancel/revert on navigate away
  const initialColor = useRef(color);
  const initialMode = useRef(mode);
  const isSaved = useRef(false);

  useEffect(() => {
    // Record initial settings directly from localStorage to ensure accurate cancel/revert behavior
    const savedColor = localStorage.getItem("theme-color") as ThemeColor;
    const savedMode = localStorage.getItem("theme-mode") as ThemeMode;
    if (savedColor) initialColor.current = savedColor;
    if (savedMode) initialMode.current = savedMode;
    isSaved.current = false;

    return () => {
      // Revert if the user navigates away without explicitly saving changes
      if (!isSaved.current) {
        setColor(initialColor.current);
        setMode(initialMode.current);
      }
    };
  }, [setColor, setMode]);

  // Tab State
  const [activeTab, setActiveTab] = useState<
    "account" | "notifications" | "appearance" | "preferences" | "learning"
  >("account");

  const {
    settings: notifSettings,
    updateSettings: updateNotifSettings,
    requestPermission: reqNotifPermission,
    permission: notifPermission,
    sendTestNotification,
  } = useNotifications();

  // Form States (Simulasi)
  const [username, setUsername] = useState("japan_learner");
  const [email, setEmail] = useState("learner@japanapp.com");
  const [soundEffects, setSoundEffects] = useState(true);
  const [animations, setAnimations] = useState(true);
  const [motivationalMsgs, setMotivationalMsgs] = useState(true);
  const [speakingExercises, setSpeakingExercises] = useState(true);
  const [listeningExercises, setListeningExercises] = useState(true);

  // Privacy States (Simulasi)
  const [publicProfile, setPublicProfile] = useState(true);
  const [friendRequests, setFriendRequests] = useState(true);
  const [shareProgress, setShareProgress] = useState(true);

  // Reset states
  const [confirmReset, setConfirmReset] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 2500);
  };

  const handleSave = () => {
    const savedColor = localStorage.getItem("theme-color");
    const savedMode = localStorage.getItem("theme-mode");

    if (color === savedColor && mode === savedMode) {
      triggerToast("Tidak ada perubahan yang dilakukan!");
      return;
    }

    isSaved.current = true;
    saveTheme(color, mode);
    initialColor.current = color;
    initialMode.current = mode;
    triggerToast("Pengaturan berhasil disimpan!");
  };

  return (
    <Container>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        current="Pengaturan"
      />

      <ContentWrapper>
        <PageHeader>
          <h1>Pengaturan Dashboard</h1>
          <p>
            Kelola detail akun, preferensi suara, tema tampilan, dan data
            belajar bahasa Jepang Anda.
          </p>
        </PageHeader>

        <MainLayout>
          {/* SIDEBAR TABS */}
          <Sidebar>
            <TabButton
              $active={activeTab === "account"}
              onClick={() => setActiveTab("account")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span className="text-desktop">Akun & Fitur</span>
              <span className="text-mobile">Akun</span>
            </TabButton>

            <TabButton
              $active={activeTab === "notifications"}
              onClick={() => setActiveTab("notifications")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="text-desktop">Notifikasi & Reminders</span>
              <span className="text-mobile">Notif</span>
            </TabButton>
            <TabButton
              $active={activeTab === "appearance"}
              onClick={() => setActiveTab("appearance")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
              </svg>
              <span className="text-desktop">Tampilan / Tema</span>
              <span className="text-mobile">Tema</span>
            </TabButton>
            <TabButton
              $active={activeTab === "preferences"}
              onClick={() => setActiveTab("preferences")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span className="text-desktop">Privasi & Keamanan</span>
              <span className="text-mobile">Privasi</span>
            </TabButton>
            <TabButton
              $active={activeTab === "learning"}
              onClick={() => setActiveTab("learning")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              <span className="text-desktop">Data Belajar</span>
              <span className="text-mobile">Data</span>
            </TabButton>
          </Sidebar>

          {/* SETTINGS CARD DYNAMIC SHOWCASE */}
          <SettingsCard>
            {activeTab === "account" && (
              <>
                <TabHeader>
                  <h2>Pengaturan Akun & Fitur</h2>
                  <p>
                    Kelola kredensial akun dan pilihan metode interaksi kuis
                    belajar Anda.
                  </p>
                </TabHeader>
                <FormGrid>
                  <FormGroup>
                    <label htmlFor="username">Nama Pengguna (Username)</label>
                    <FormInput
                      id="username"
                      type="text"
                      placeholder="japan_learner"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </FormGroup>
                  <FormGroup>
                    <label htmlFor="email">Alamat Email</label>
                    <FormInput
                      id="email"
                      type="email"
                      placeholder="learner@japanapp.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </FormGroup>

                  <div style={{ marginTop: "0.5rem" }}>
                    <SectionTitle>Metode & Pengalaman Belajar</SectionTitle>
                    <ToggleList>
                      <ToggleRow>
                        <ToggleInfo>
                          <span className="title">
                            Efek Suara (Sound Effects)
                          </span>
                          <span className="desc">
                            Mainkan efek audio yang memuaskan ketika menjawab
                            benar atau salah.
                          </span>
                        </ToggleInfo>
                        <SwitchButton
                          $checked={soundEffects}
                          onClick={() => setSoundEffects(!soundEffects)}
                        />
                      </ToggleRow>

                      <ToggleRow>
                        <ToggleInfo>
                          <span className="title">
                            Animasi Mikro (Animations)
                          </span>
                          <span className="desc">
                            Gunakan efek transisi halus pada kartu dan lencana
                            heksagonal.
                          </span>
                        </ToggleInfo>
                        <SwitchButton
                          $checked={animations}
                          onClick={() => setAnimations(!animations)}
                        />
                      </ToggleRow>

                      <ToggleRow>
                        <ToggleInfo>
                          <span className="title">Pesan Motivasi</span>
                          <span className="desc">
                            Tampilkan pesan penyemangat dari maskot setelah
                            menyelesaikan latihan kuis.
                          </span>
                        </ToggleInfo>
                        <SwitchButton
                          $checked={motivationalMsgs}
                          onClick={() => setMotivationalMsgs(!motivationalMsgs)}
                        />
                      </ToggleRow>

                      <ToggleRow>
                        <ToggleInfo>
                          <span className="title">
                            Latihan Berbicara (Speaking)
                          </span>
                          <span className="desc">
                            Aktifkan latihan pengucapan interaktif menggunakan
                            mikrofon peramban.
                          </span>
                        </ToggleInfo>
                        <SwitchButton
                          $checked={speakingExercises}
                          onClick={() =>
                            setSpeakingExercises(!speakingExercises)
                          }
                        />
                      </ToggleRow>

                      <ToggleRow>
                        <ToggleInfo>
                          <span className="title">
                            Latihan Mendengarkan (Listening)
                          </span>
                          <span className="desc">
                            Sertakan soal latihan pendengaran audio penutur asli
                            Jepang (Native Speaker).
                          </span>
                        </ToggleInfo>
                        <SwitchButton
                          $checked={listeningExercises}
                          onClick={() =>
                            setListeningExercises(!listeningExercises)
                          }
                        />
                      </ToggleRow>
                    </ToggleList>
                  </div>
                </FormGrid>
              </>
            )}

            {activeTab === "notifications" && (
              <>
                <TabHeader>
                  <h2>Notifikasi & Reminders PWA</h2>
                  <p>
                    Atur pengingat harian, peringatan streak bahaya, serta perizinan notifikasi push browser.
                  </p>
                </TabHeader>

                <FormGrid>
                  <FormGroup>
                    <label>Perizinan Notifikasi System / PWA</label>
                    <SubDescription>
                      Status Izin Browser saat ini:{" "}
                      <strong style={{ color: notifPermission === "granted" ? "#10b981" : "#f59e0b", display: "inline-flex", alignItems: "center", gap: "5px" }}>
                        {notifPermission === "granted" ? (
                          <>
                            <EmojiSvg symbol="✅" size={15} /> Diizinkan (Granted)
                          </>
                        ) : (
                          <>
                            <EmojiSvg symbol="⚠️" size={15} /> Belum Diizinkan
                          </>
                        )}
                      </strong>
                    </SubDescription>

                    {notifPermission !== "granted" && (
                      <SaveButton
                        type="button"
                        style={{ marginTop: "0.5rem", background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", display: "inline-flex", alignItems: "center", gap: "6px" }}
                        onClick={async () => {
                          const ok = await reqNotifPermission();
                          if (ok) triggerToast("Izin notifikasi browser berhasil diberikan!");
                          else triggerToast("Izin notifikasi ditolak oleh browser.");
                        }}
                      >
                        <EmojiSvg symbol="🔔" size={16} color="#ffffff" /> Izinkan Notifikasi Browser
                      </SaveButton>
                    )}
                  </FormGroup>

                  <FormGroup>
                    <label htmlFor="reminderTime" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <EmojiSvg symbol="⏰" size={16} /> Jam Pengingat Harian (Daily Reminder Time)
                    </label>
                    <SubDescription>Tentukan jam favorit Anda untuk diingatkan latihan Jepang setiap hari.</SubDescription>
                    <FormInput
                      id="reminderTime"
                      type="time"
                      value={notifSettings.dailyReminderTime}
                      onChange={(e) => {
                        updateNotifSettings({ dailyReminderTime: e.target.value });
                        triggerToast(`Jam pengingat diubah ke ${e.target.value}`);
                      }}
                      style={{ maxWidth: "200px" }}
                    />
                  </FormGroup>

                  <div>
                    <SectionTitle>Pilihan Pengingat &amp; Alert</SectionTitle>
                    <ToggleList>
                      <ToggleRow>
                        <ToggleInfo>
                          <span className="title" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <EmojiSvg symbol="☀️" size={17} /> Pengingat Pagi Hari (Jam 09:00)
                          </span>
                          <span className="desc">
                            Terima notifikasi di pagi hari (09:00) untuk menyemangati awal hari dengan latihan singkat 5 menit.
                          </span>
                        </ToggleInfo>
                        <SwitchButton
                          $checked={notifSettings.morningReminder !== false}
                          onClick={() => updateNotifSettings({ morningReminder: notifSettings.morningReminder === false ? true : false })}
                        />
                      </ToggleRow>

                      <ToggleRow>
                        <ToggleInfo>
                          <span className="title" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <StreakFireSvg size={17} /> Peringatan Streak Dalam Bahaya
                          </span>
                          <span className="desc">
                            Terima notifikasi peringatan menjelang malam jika Anda belum latihan hari ini.
                          </span>
                        </ToggleInfo>
                        <SwitchButton
                          $checked={notifSettings.streakDangerAlert}
                          onClick={() => updateNotifSettings({ streakDangerAlert: !notifSettings.streakDangerAlert })}
                        />
                      </ToggleRow>

                      <ToggleRow>
                        <ToggleInfo>
                          <span className="title" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <EmojiSvg symbol="🧠" size={17} /> Pengingat SRS &amp; Belajar
                          </span>
                          <span className="desc">Dapatkan notifikasi saat item memori jangka panjang siap diulas.</span>
                        </ToggleInfo>
                        <SwitchButton
                          $checked={notifSettings.srsReminder}
                          onClick={() => updateNotifSettings({ srsReminder: !notifSettings.srsReminder })}
                        />
                      </ToggleRow>

                      <ToggleRow>
                        <ToggleInfo>
                          <span className="title" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <GemSvg size={17} /> Pengingat Daily Quest &amp; Bonus
                          </span>
                          <span className="desc">Ingatkan bila ada misi harian yang belum diklaim.</span>
                        </ToggleInfo>
                        <SwitchButton
                          $checked={notifSettings.questReminders}
                          onClick={() => updateNotifSettings({ questReminders: !notifSettings.questReminders })}
                        />
                      </ToggleRow>

                      <ToggleRow>
                        <ToggleInfo>
                          <span className="title" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <TrophyColoredSvg size={17} /> Update Peringkat &amp; Liga
                          </span>
                          <span className="desc">Notifikasi saat posisi peringkat Anda berubah atau terancam turun liga.</span>
                        </ToggleInfo>
                        <SwitchButton
                          $checked={notifSettings.leagueUpdates}
                          onClick={() => updateNotifSettings({ leagueUpdates: !notifSettings.leagueUpdates })}
                        />
                      </ToggleRow>
                    </ToggleList>
                  </div>

                  <div style={{ marginTop: "1rem", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                    <SaveButton
                      type="button"
                      style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
                      onClick={() => {
                        sendTestNotification();
                        triggerToast("Notifikasi tes terkirim! Cek ikon bel TopBar & Notifikasi OS");
                      }}
                    >
                      <EmojiSvg symbol="🧪" size={16} color="#ffffff" /> Kirim Tes Notifikasi System
                    </SaveButton>
                  </div>

                  <div style={{ marginTop: "1.5rem", padding: "1.25rem", borderRadius: "16px", background: "rgba(var(--primary-rgb, 79, 70, 229), 0.08)", border: "1px solid rgba(var(--primary-rgb, 79, 70, 229), 0.25)" }}>
                    <h3 style={{ margin: "0 0 0.5rem 0", fontSize: "0.95rem", fontWeight: "850", color: "var(--foreground)", display: "flex", alignItems: "center", gap: "6px" }}>
                      <EmojiSvg symbol="📱" size={18} /> Cara Mengaktifkan Banner Melayang di HP Android (Floating Banner)
                    </h3>
                    <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: "1.4" }}>
                      Agar notifikasi meluncur melayang di layar HP Anda saat membuka aplikasi lain:
                    </p>
                    <ol style={{ margin: 0, paddingLeft: "1.2rem", fontSize: "0.78rem", color: "var(--foreground)", lineHeight: "1.6" }}>
                      <li><strong>Tambahkan ke Layar Utama (Install PWA)</strong>: Ketuk <strong>⋮</strong> di Chrome HP lalu pilih <em>&quot;Tambahkan ke Layar Utama&quot; / &quot;Install Aplikasi&quot;</em>.</li>
                      <li><strong>Buka Pengaturan HP</strong>: Masuk ke <em>Settings &rarr; Aplikasi &rarr; JapanApp (atau Chrome) &rarr; Notifikasi</em>.</li>
                      <li><strong>Aktifkan Sakelar Melayang</strong>: Nyalakan sakelar <strong>&quot;Notifikasi Melayang&quot; / &quot;Floating Notifications&quot; / &quot;Spanduk&quot;</strong>.</li>
                    </ol>
                  </div>
                </FormGrid>
              </>
            )}

            {activeTab === "appearance" && (
              <>
                <TabHeader>
                  <h2>Tema & Gaya Tampilan</h2>
                  <p>
                    Kustomisasi skema warna aksen dan mode visual aplikasi
                    JapanApp sesuai selera Anda.
                  </p>
                </TabHeader>
                <FormGrid>
                  <FormGroup>
                    <label>Warna Aksen Aplikasi (Theme Accent Color)</label>
                    <SubDescription>
                      Klik lingkaran warna di bawah ini untuk mengubah seluruh
                      aksen visual web secara real-time.
                    </SubDescription>
                    <ColorGrid>
                      {Object.entries(themes).map(([key, value]) => (
                        <ColorBtn
                          key={key}
                          type="button"
                          $color={value.primary}
                          $isSelected={color === key}
                          onClick={() => {
                            setColor(key as any);
                            triggerToast(`Pratinjau aksen: ${key}`);
                          }}
                          title={key}
                        />
                      ))}
                    </ColorGrid>
                  </FormGroup>

                  <FormGroup style={{ marginTop: "1rem" }}>
                    <label>Mode Tampilan (Appearance Mode)</label>
                    <ModeRow>
                      <ModeBox
                        $active={mode === "light"}
                        onClick={() => {
                          setMode("light");
                          triggerToast("Pratinjau Mode Terang");
                        }}
                      >
                        <span className="icon" style={{ display: "inline-flex", alignItems: "center" }}>
                          <EmojiSvg symbol="☀️" size={24} />
                        </span>
                        <span>Mode Terang</span>
                      </ModeBox>
                      <ModeBox
                        $active={mode === "dark"}
                        onClick={() => {
                          setMode("dark");
                          triggerToast("Pratinjau Mode Gelap");
                        }}
                      >
                        <span className="icon" style={{ display: "inline-flex", alignItems: "center" }}>
                          <EmojiSvg symbol="🌙" size={24} />
                        </span>
                        <span>Mode Gelap</span>
                      </ModeBox>
                    </ModeRow>
                  </FormGroup>

                  <FormGroup style={{ marginTop: "1.5rem" }}>
                    <label>Format Tata Letak Web (Layout Mode)</label>
                    <SubDescription>
                      Pilih format tata letak navigasi web utama sesuai preferensi tampilan Anda.
                    </SubDescription>
                    <ModeRow>
                      <ModeBox
                        $active={deviceMode === "mobile"}
                        onClick={() => {
                          setDeviceMode("mobile");
                          triggerToast("Format Tata Letak: App Layout (Sidebar)");
                        }}
                      >
                        <span className="icon" style={{ display: "inline-flex", alignItems: "center" }}>
                          <EmojiSvg symbol="📱" size={24} />
                        </span>
                        <span>Mode App (Sidebar Samping)</span>
                      </ModeBox>
                      <ModeBox
                        $active={deviceMode === "pc"}
                        onClick={() => {
                          setDeviceMode("pc");
                          triggerToast("Format Tata Letak: PC Layout (Navbar Atas)");
                        }}
                      >
                        <span className="icon" style={{ display: "inline-flex", alignItems: "center" }}>
                          <EmojiSvg symbol="🖥️" size={24} />
                        </span>
                        <span>Mode PC (Navbar Atas)</span>
                      </ModeBox>
                    </ModeRow>
                  </FormGroup>

                  <FormGroup style={{ marginTop: "1.5rem" }}>
                    <label>Mode Bahasa Pembelajaran (Learning Language)</label>
                    <SubDescription>
                      Pilih bahasa utama untuk soal kuis, petunjuk (*hints*), dan penjelasan materi di halaman Lessons.
                    </SubDescription>
                    <ModeRow>
                      <ModeBox
                        $active={lessonLanguage === "id"}
                        onClick={() => {
                          setLessonLanguage("id");
                          triggerToast("Mode Bahasa: Bahasa Indonesia (Bawaan)");
                        }}
                      >
                        <span className="icon" style={{ display: "inline-flex", alignItems: "center" }}>
                          <CountryFlagSvg country="ID" size={26} />
                        </span>
                        <span>Bahasa Indonesia (Santai / Bawaan)</span>
                      </ModeBox>
                      <ModeBox
                        $active={lessonLanguage === "en"}
                        onClick={() => {
                          setLessonLanguage("en");
                          triggerToast("Mode Bahasa: English Pure");
                        }}
                      >
                        <span className="icon" style={{ display: "inline-flex", alignItems: "center" }}>
                          <CountryFlagSvg country="GB" size={26} />
                        </span>
                        <span>English (Bahasa Inggris Murni)</span>
                      </ModeBox>
                    </ModeRow>
                  </FormGroup>
                </FormGrid>
              </>
            )}

            {activeTab === "preferences" && (
              <>
                <TabHeader>
                  <h2>Privasi & Keamanan Sosial</h2>
                  <p>
                    Atur visibilitas progres belajar Anda dan batasi interaksi
                    pertemanan sosial.
                  </p>
                </TabHeader>
                <FormGrid>
                  <ToggleList>
                    <ToggleRow>
                      <ToggleInfo>
                        <span className="title">
                          Profil Publik (Public Profile)
                        </span>
                        <span className="desc">
                          Izinkan pengguna lain mencari profil Anda dan melihat
                          lencana heksagonal Anda.
                        </span>
                      </ToggleInfo>
                      <SwitchButton
                        $checked={publicProfile}
                        onClick={() => setPublicProfile(!publicProfile)}
                      />
                    </ToggleRow>

                    <ToggleRow>
                      <ToggleInfo>
                        <span className="title">
                          Terima Permintaan Pertemanan
                        </span>
                        <span className="desc">
                          Izinkan pengguna lain mengikuti progres belajar Anda
                          atau mengundang ke grup belajar.
                        </span>
                      </ToggleInfo>
                      <SwitchButton
                        $checked={friendRequests}
                        onClick={() => setFriendRequests(!friendRequests)}
                      />
                    </ToggleRow>

                    <ToggleRow>
                      <ToggleInfo>
                        <span className="title">Bagikan Progres Mingguan</span>
                        <span className="desc">
                          Tampilkan streak belajar harian dan pencapaian Kanji
                          Anda di papan peringkat global.
                        </span>
                      </ToggleInfo>
                      <SwitchButton
                        $checked={shareProgress}
                        onClick={() => setShareProgress(!shareProgress)}
                      />
                    </ToggleRow>
                  </ToggleList>
                </FormGrid>
              </>
            )}

            {activeTab === "learning" && (
              <>
                <TabHeader>
                  <h2>Manajemen Data Belajar</h2>
                  <p>
                    Tinjau dan reset histori kuis, statistik streak harian,
                    serta level EXP Anda.
                  </p>
                </TabHeader>
                <FormGrid>
                  <DangerCard>
                    <DangerTitle>
                      <EmojiSvg symbol="⚠️" size={20} /> Zona Bahaya (Danger Zone)
                    </DangerTitle>
                    <DangerDesc>
                      Menyetel ulang data belajar akan menghapus semua level
                      EXP, streak harian, lencana heksagonal, dan histori
                      penguasaan huruf Kanji &amp; Kosakata Anda secara permanen.
                      Tindakan ini tidak dapat dibatalkan.
                    </DangerDesc>

                    <DangerButton
                      type="button"
                      $confirming={confirmReset}
                      style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
                      onClick={() => {
                        if (confirmReset) {
                          resetProgress();
                          triggerToast(
                            "Seluruh progres belajar telah di-reset!",
                          );
                          setConfirmReset(false);
                        } else {
                          setConfirmReset(true);
                          setTimeout(() => setConfirmReset(false), 5000); // Auto cancel after 5s
                        }
                      }}
                    >
                      {confirmReset ? (
                        <>
                          <EmojiSvg symbol="⚠️" size={16} color="currentColor" /> Klik Sekali Lagi untuk Reset!
                        </>
                      ) : (
                        <>
                          <EmojiSvg symbol="🗑️" size={16} color="currentColor" /> Reset Seluruh Progres
                        </>
                      )}
                    </DangerButton>
                  </DangerCard>
                </FormGrid>
              </>
            )}

            {/* SAVE ACTIONS */}
            <ActionButtonGroup>
              <CancelButton
                type="button"
                onClick={() => {
                  const isUnchanged =
                    color === initialColor.current &&
                    mode === initialMode.current;
                  if (isUnchanged) {
                    triggerToast("Tidak ada perubahan yang dibatalkan!");
                  } else {
                    setColor(initialColor.current);
                    setMode(initialMode.current);
                    triggerToast("Perubahan tampilan dibatalkan!");
                  }
                }}
              >
                Batal
              </CancelButton>
              <SaveButton type="button" onClick={handleSave}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                  <polyline points="17 21 17 13 7 13 7 21" />
                  <polyline points="7 3 7 8 15 8" />
                </svg>
                Simpan Perubahan
              </SaveButton>
            </ActionButtonGroup>
          </SettingsCard>
        </MainLayout>

        {/* Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <Toast
              initial={{ opacity: 0, y: 50, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 20, x: "-50%" }}
              transition={{ duration: 0.2 }}
            >
              {toastMessage}
            </Toast>
          )}
        </AnimatePresence>
      </ContentWrapper>
    </Container>
  );
}
