"use client";

import React from "react";
import {
  AlarmClock,
  ArrowLeft,
  ArrowRight,
  Award,
  Backpack,
  Banknote,
  BarChart3,
  Bell,
  Bike,
  Book,
  BookMarked,
  BookOpen,
  Bookmark,
  Bot,
  Box,
  Brain,
  Briefcase,
  Brush,
  Building,
  Building2,
  Bus,
  Calendar,
  Camera,
  Cat,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clapperboard,
  ClipboardList,
  Clock,
  Coffee,
  Compass,
  Construction,
  CreditCard,
  Delete,
  Dices,
  DoorOpen,
  Drama,
  Droplet,
  Dumbbell,
  Eraser,
  Eye,
  Feather,
  FileText,
  Film,
  Flag,
  Flame,
  FolderKanban,
  Footprints,
  Frown,
  Gamepad2,
  Globe,
  GraduationCap,
  Hammer,
  Hand,
  Handshake,
  Headphones,
  HelpCircle,
  Home,
  Hourglass,
  Inbox,
  Infinity as InfinityIcon,
  Landmark,
  Languages,
  Laptop,
  Laugh,
  Leaf,
  Lightbulb,
  Lock,
  Mail,
  MailOpen,
  Map,
  MessageCircle,
  MessageSquare,
  Monitor,
  Moon,
  Mountain,
  MountainSnow,
  Music,
  Palette,
  PartyPopper,
  PawPrint,
  Pen,
  PenTool,
  Pencil,
  Pin,
  Plane,
  Popcorn,
  Printer,
  Puzzle,
  RefreshCw,
  Rocket,
  Ruler,
  ScrollText,
  Search,
  Settings,
  ShieldAlert,
  ShoppingBag,
  Siren,
  Smile,
  Snowflake,
  Sparkles,
  Sprout,
  Star,
  Stethoscope,
  Store,
  Sun,
  Swords,
  Tag,
  Target,
  TestTube2,
  Thermometer,
  ThumbsUp,
  Timer,
  TrainFront,
  Trash2,
  TreeDeciduous,
  TriangleAlert,
  Turtle,
  Tv,
  User,
  UserCheck,
  Users,
  Utensils,
  UtensilsCrossed,
  Volume2,
  WandSparkles,
  Wrench,
  X,
  XCircle,
  Ban,
  Crown,
  Flower2,
  Hash,
  Type,
  Waves,
  MoonStar,
  ChefHat,
  ShieldCheck,
  Crosshair,
   Castle,
} from "lucide-react";
import {
  BoltSvg,
  CountryFlagSvg,
  CrownSvg,
  FoxMascotSvg,
  GemSvg,
  GiftBoxSvg,
  HeartSvg,
  LeagueEmblemSvg,
  MedalSvg,
  SakuraSvg,
  ShieldFreezeSvg,
  StreakFireSvg,
  ToriiSvg,
  TrophyColoredSvg,
} from "./GamificationIcons";

export interface EmojiSvgProps {
  symbol: string;
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

const cleanEmoji = (raw: string) => raw.replace(/\uFE0F/g, "").trim();

export function EmojiSvg({
  symbol,
  size = 20,
  color,
  className,
  style,
}: EmojiSvgProps) {
  const s = cleanEmoji(symbol || "");
  const inlineStyle: React.CSSProperties = {
    display: "inline-block",
    verticalAlign: "middle",
    flexShrink: 0,
    ...(color ? { color } : {}),
    ...style,
  };

  // 1. Custom Vibrant Colored Gamification & Japanese Identity SVGs
  switch (s) {
    case "🔥":
      return <StreakFireSvg size={size} className={className} style={style} />;
    case "💎":
      return <GemSvg size={size} className={className} style={style} />;
    case "❤️":
    case "❤":
      return <HeartSvg size={size} color={color} className={className} style={style} />;
    case "💔":
      return <HeartSvg size={size} broken className={className} style={style} />;
    case "💚":
      return <LeagueEmblemSvg leagueId="emerald" size={size} className={className} style={style} />;
    case "💜":
      return <LeagueEmblemSvg leagueId="amethyst" size={size} className={className} style={style} />;
    case "🔷":
      return <LeagueEmblemSvg leagueId="sapphire" size={size} className={className} style={style} />;
    case "🔴":
      return <LeagueEmblemSvg leagueId="ruby" size={size} className={className} style={style} />;
    case "🦪":
      return <LeagueEmblemSvg leagueId="pearl" size={size} className={className} style={style} />;
    case "🥇":
      return <MedalSvg tier="gold" size={size} className={className} style={style} />;
    case "🥈":
      return <MedalSvg tier="silver" size={size} className={className} style={style} />;
    case "🥉":
      return <MedalSvg tier="bronze" size={size} className={className} style={style} />;
    case "🏆":
      return <TrophyColoredSvg size={size} className={className} style={style} />;
    case "👑":
    case "♛":
      return <CrownSvg size={size} className={className} style={style} />;
    case "⚡":
      return <BoltSvg size={size} className={className} style={style} />;
    case "🛡️":
    case "🛡":
      return <ShieldFreezeSvg size={size} className={className} style={style} />;
    case "🎁":
      return <GiftBoxSvg size={size} className={className} style={style} />;
    case "🇯🇵":
      return <CountryFlagSvg country="JP" size={size} className={className} style={style} />;
    case "🇮🇩":
      return <CountryFlagSvg country="ID" size={size} className={className} style={style} />;
    case "🇬🇧":
      return <CountryFlagSvg country="GB" size={size} className={className} style={style} />;
    case "🦊":
      return <FoxMascotSvg size={size} className={className} style={style} />;
    case "🌸":
    case "💮":
      return <SakuraSvg size={size} className={className} style={style} />;
    case "⛩":
    case "⛩️":
      return <ToriiSvg size={size} className={className} style={style} />;
    default:
      break;
  }

  // 2. Lucide Vector Icons Mapping for UI, Study, Objects, & Avatars
  const lucideProps = {
    size,
    className,
    style: inlineStyle,
    strokeWidth: 2.1,
    "aria-hidden": true as const,
  };

  switch (s) {
    // Status, Navigation & System
    case "♾":
    case "♾️":
      return <InfinityIcon {...lucideProps} color={color || "#fbbf24"} />;
    case "✓":
      return <Check {...lucideProps} color={color || "#10b981"} strokeWidth={2.8} />;
    case "✅":
      return <CheckCircle2 {...lucideProps} color={color || "#10b981"} />;
    case "✕":
    case "✗":
      return <X {...lucideProps} />;
    case "❌":
      return <XCircle {...lucideProps} color={color || "#ef4444"} />;
    case "🚫":
      return <Ban {...lucideProps} color={color || "#ef4444"} />;
    case "⚠":
    case "⚠️":
      return <TriangleAlert {...lucideProps} color={color || "#f59e0b"} />;
    case "🚨":
      return <Siren {...lucideProps} color={color || "#ef4444"} />;
    case "🚧":
      return <Construction {...lucideProps} color={color || "#f59e0b"} />;
    case "🔒":
      return <Lock {...lucideProps} />;
    case "⚙":
    case "⚙️":
      return <Settings {...lucideProps} />;
    case "🔍":
      return <Search {...lucideProps} />;
    case "🔔":
      return <Bell {...lucideProps} />;
    case "🏠":
      return <Home {...lucideProps} />;
    case "🚪":
      return <DoorOpen {...lucideProps} />;
    case "🌐":
      return <Globe {...lucideProps} />;
    case "🗺":
    case "🗺️":
      return <Map {...lucideProps} />;
    case "🧭":
      return <Compass {...lucideProps} color={color || "#10b981"} />;
    case "➔":
    case "➡":
    case "➡️":
    case "👉":
      return <ArrowRight {...lucideProps} />;
    case "⬅":
    case "⬅️":
      return <ArrowLeft {...lucideProps} />;
    case "◀":
    case "◀️":
      return <ChevronLeft {...lucideProps} />;
    case "▶":
    case "▶️":
      return <ChevronRight {...lucideProps} />;
    case "👆":
      return <Hand {...lucideProps} />;
    case "⌫":
      return <Delete {...lucideProps} />;
    case "🗑":
    case "🗑️":
      return <Trash2 {...lucideProps} />;

    // Gamification, Rewards & Stars
    case "🎯":
      return <Target {...lucideProps} color={color || "#ef4444"} />;
    case "🚀":
      return <Rocket {...lucideProps} color={color || "#6366f1"} />;
    case "🎉":
    case "🥳":
    case "🎆":
      return <PartyPopper {...lucideProps} color={color || "#f59e0b"} />;
    case "✨":
      return <Sparkles {...lucideProps} color={color || "#fbbf24"} />;
    case "🌟":
    case "⭐":
    case "★":
      return <Star {...lucideProps} color={color || "#f59e0b"} fill={color || "#f59e0b"} />;
    case "☆":
      return <Star {...lucideProps} color={color || "#94a3b8"} />;
    case "💯":
      return <Award {...lucideProps} color={color || "#ef4444"} />;
    case "🎮":
      return <Gamepad2 {...lucideProps} color={color || "#8b5cf6"} />;
    case "🧩":
      return <Puzzle {...lucideProps} color={color || "#f59e0b"} />;
    case "🎴":
      return <Flower2 {...lucideProps} color={color || "#e11d48"} />;
    case "🎲":
      return <Dices {...lucideProps} color={color || "#6366f1"} />;
    case "⚔":
    case "⚔️":
      return <Swords {...lucideProps} color={color || "#f43f5e"} />;
    case "🏹":
      return <Crosshair {...lucideProps} color={color || "#10b981"} />;
    case "🛍":
    case "🛍️":
      return <ShoppingBag {...lucideProps} color={color || "#ec4899"} />;
    case "📊":
      return <BarChart3 {...lucideProps} color={color || "#3b82f6"} />;
    case "🏁":
    case "🎌":
    case "🎏":
      return <Flag {...lucideProps} color={color || "#ef4444"} />;
    case "🟢":
      return <Circle {...lucideProps} color="#22c55e" fill="#22c55e" />;
    case "🟡":
      return <Circle {...lucideProps} color="#eab308" fill="#eab308" />;
    case "⚪":
      return <Circle {...lucideProps} color="#e2e8f0" fill="#e2e8f0" />;

    // Study, Writing, Language & Media
    case "📖":
      return <BookOpen {...lucideProps} color={color || "#3b82f6"} />;
    case "📚":
      return <BookMarked {...lucideProps} color={color || "#6366f1"} />;
    case "📘":
      return <Book {...lucideProps} color={color || "#2563eb"} />;
    case "📝":
    case "📋":
      return <ClipboardList {...lucideProps} color={color || "#8b5cf6"} />;
    case "📄":
      return <FileText {...lucideProps} />;
    case "📜":
      return <ScrollText {...lucideProps} color={color || "#d97706"} />;
    case "✍":
    case "✍️":
    case "✒":
    case "✒️":
      return <PenTool {...lucideProps} color={color || "#ec4899"} />;
    case "✏":
    case "✏️":
      return <Pencil {...lucideProps} color={color || "#f59e0b"} />;
    case "🖌":
    case "🖌️":
      return <Brush {...lucideProps} color={color || "#8b5cf6"} />;
    case "🧹":
      return <Eraser {...lucideProps} />;
    case "🛠":
    case "🛠️":
      return <Wrench {...lucideProps} color={color || "#f59e0b"} />;
    case "🔤":
      return <Type {...lucideProps} color={color || "#14b8a6"} />;
    case "🔢":
      return <Hash {...lucideProps} color={color || "#0ea5e9"} />;
    case "🈸":
    case "🉐":
    case "🈁":
      return <Languages {...lucideProps} color={color || "#e11d48"} />;
    case "🎓":
      return <GraduationCap {...lucideProps} color={color || "#6366f1"} />;
    case "💡":
      return <Lightbulb {...lucideProps} color={color || "#eab308"} />;
    case "🧠":
      return <Brain {...lucideProps} color={color || "#ec4899"} />;
    case "💪":
      return <Dumbbell {...lucideProps} color={color || "#f97316"} />;
    case "🎧":
      return <Headphones {...lucideProps} color={color || "#6366f1"} />;
    case "🔊":
      return <Volume2 {...lucideProps} color={color || "#3b82f6"} />;
    case "🗣":
    case "🗣️":
    case "💬":
      return <MessageCircle {...lucideProps} color={color || "#10b981"} />;
    case "💭":
      return <MessageSquare {...lucideProps} />;
    case "🐢":
      return <Turtle {...lucideProps} color={color || "#10b981"} />;
    case "🔄":
      return <RefreshCw {...lucideProps} color={color || "#8b5cf6"} />;
    case "⏱":
    case "⏱️":
      return <Timer {...lucideProps} color={color || "#3b82f6"} />;
    case "⏰":
      return <AlarmClock {...lucideProps} color={color || "#f43f5e"} />;
    case "⏳":
    case "⌛":
      return <Hourglass {...lucideProps} color={color || "#f59e0b"} />;
    case "📅":
      return <Calendar {...lucideProps} color={color || "#3b82f6"} />;
    case "🕐":
    case "🕒":
      return <Clock {...lucideProps} />;
    case "👁":
    case "👁️":
    case "🧐":
      return <Eye {...lucideProps} />;
    case "📷":
      return <Camera {...lucideProps} />;
    case "📌":
      return <Pin {...lucideProps} color={color || "#ef4444"} />;
    case "🔖":
      return <Bookmark {...lucideProps} color={color || "#f59e0b"} />;
    case "🏷":
    case "🏷️":
      return <Tag {...lucideProps} />;
    case "📐":
      return <Ruler {...lucideProps} />;
    case "🗂":
    case "🗂️":
      return <FolderKanban {...lucideProps} />;
    case "🎬":
      return <Clapperboard {...lucideProps} />;
    case "🎶":
      return <Music {...lucideProps} color={color || "#ec4899"} />;
    case "📥":
      return <Inbox {...lucideProps} />;
    case "🖨":
    case "🖨️":
      return <Printer {...lucideProps} />;
    case "📧":
      return <Mail {...lucideProps} />;
    case "📭":
      return <MailOpen {...lucideProps} />;
    case "📱":
      return < Monitor {...lucideProps} />;
    case "🖥":
    case "🖥️":
      return <Monitor {...lucideProps} />;
    case "🎨":
      return <Palette {...lucideProps} color={color || "#ec4899"} />;
    case "🧪":
      return <TestTube2 {...lucideProps} color={color || "#10b981"} />;
    case "❓":
    case "🤔":
      return <HelpCircle {...lucideProps} color={color || "#f59e0b"} />;

    // Places, Culture, Weather & Objects
    case "🗻":
    case "⛰":
    case "⛰️":
    case "🌋":
      return <MountainSnow {...lucideProps} color={color || "#6366f1"} />;
    case "🏯":
    case "🗼":
    case "🏮":
      return <Castle {...lucideProps} color={color || "#e11d48"} />;
    case "🏪":
      return <Store {...lucideProps} color={color || "#10b981"} />;
    case "🏨":
    case "🏢":
      return <Building2 {...lucideProps} color={color || "#6366f1"} />;
    case "🏦":
      return <Landmark {...lucideProps} color={color || "#eab308"} />;
    case "🍱":
    case "🍣":
      return <UtensilsCrossed {...lucideProps} color={color || "#f97316"} />;
    case "☕":
      return <Coffee {...lucideProps} color={color || "#d97706"} />;
    case "🍿":
      return <Popcorn {...lucideProps} color={color || "#f59e0b"} />;
    case "💼":
    case "👔":
      return <Briefcase {...lucideProps} color={color || "#64748b"} />;
    case "🎒":
      return <Backpack {...lucideProps} color={color || "#ef4444"} />;
    case "💴":
      return <Banknote {...lucideProps} color={color || "#10b981"} />;
    case "💳":
      return <CreditCard {...lucideProps} color={color || "#3b82f6"} />;
    case "🚌":
      return <Bus {...lucideProps} color={color || "#f59e0b"} />;
    case "🚇":
      return <TrainFront {...lucideProps} color={color || "#0ea5e9"} />;
    case "🚲":
      return <Bike {...lucideProps} color={color || "#10b981"} />;
    case "🚶":
      return <Footprints {...lucideProps} />;
    case "📦":
      return <Box {...lucideProps} color={color || "#d97706"} />;
    case "📺":
      return <Tv {...lucideProps} />;
    case "☀":
    case "☀️":
    case "🌞":
      return <Sun {...lucideProps} color={color || "#f59e0b"} />;
    case "🌙":
    case "💤":
      return <MoonStar {...lucideProps} color={color || "#818cf8"} />;
    case "❄":
    case "❄️":
      return <Snowflake {...lucideProps} color={color || "#38bdf8"} />;
    case "💧":
    case "🤿":
      return <Droplet {...lucideProps} color={color || "#0ea5e9"} />;
    case "🍃":
    case "🎋":
      return <Leaf {...lucideProps} color={color || "#10b981"} />;
    case "🌱":
      return <Sprout {...lucideProps} color={color || "#22c55e"} />;
    case "🌳":
      return <TreeDeciduous {...lucideProps} color={color || "#16a34a"} />;
    case "🪶":
      return <Feather {...lucideProps} color={color || "#a855f7"} />;
    case "🎭":
    case "👹":
      return <Drama {...lucideProps} color={color || "#ef4444"} />;
    case "🤝":
      return <Handshake {...lucideProps} color={color || "#f59e0b"} />;
    case "👍":
      return <ThumbsUp {...lucideProps} color={color || "#3b82f6"} />;

    // People, Dialogue Speakers & Animal Avatars
    case "👤":
      return <User {...lucideProps} />;
    case "👥":
    case "👨‍👩‍👧‍👦":
      return <Users {...lucideProps} />;
    case "👨🏻‍🍳":
    case "👨‍🍳":
      return <ChefHat {...lucideProps} color={color || "#f97316"} />;
    case "👨🏻‍⚕":
    case "👨🏻‍⚕️":
      return <Stethoscope {...lucideProps} color={color || "#10b981"} />;
    case "👮🏻‍♂":
    case "👮🏻‍♂️":
      return <ShieldCheck {...lucideProps} color={color || "#3b82f6"} />;
    case "👨🏻‍✈":
    case "👨🏻‍✈️":
      return <Plane {...lucideProps} color={color || "#0ea5e9"} />;
    case "🧑🏻‍💻":
    case "👨🏻‍💻":
      return <Laptop {...lucideProps} color={color || "#6366f1"} />;
    case "🧑🏻‍🎓":
    case "👨🏻‍🏫":
    case "👩🏻‍🏫":
      return <GraduationCap {...lucideProps} color={color || "#8b5cf6"} />;
    case "👨🏻‍💼":
    case "👨‍💼":
    case "👩🏻‍💼":
    case "🤵🏻":
      return <UserCheck {...lucideProps} color={color || "#3b82f6"} />;
    case "🧙‍♂":
    case "🧙‍♂️":
      return <WandSparkles {...lucideProps} color={color || "#a855f7"} />;
    case "🤖":
      return <Bot {...lucideProps} color={color || "#06b6d4"} />;
    case "🐱":
    case "😼":
      return <Cat {...lucideProps} color={color || "#f59e0b"} />;
    case "🐼":
    case "🐯":
    case "🐰":
    case "🦁":
    case "🐨":
    case "🐸":
    case "🐻":
    case "🦄":
    case "🐵":
    case "🦉":
      return <PawPrint {...lucideProps} color={color || "#f97316"} />;
    case "😎":
    case "😅":
      return <Laugh {...lucideProps} color={color || "#eab308"} />;
    case "😢":
    case "💩":
      return <Frown {...lucideProps} color={color || "#94a3b8"} />;
    case "🤒":
      return <Thermometer {...lucideProps} color={color || "#ef4444"} />;

    default:
      // Any remaining person skin-tone / gender modifier sequence -> clean User SVG
      return <User {...lucideProps} />;
  }
}

export default EmojiSvg;
