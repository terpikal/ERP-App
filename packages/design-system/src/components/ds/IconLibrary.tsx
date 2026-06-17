import React, { createContext, useContext, useState } from 'react';
import { cn } from '@/lib/utils';

// ─── Lucide ───
import {
  Home as LuHome, User as LuUser, Settings as LuSettings, Search as LuSearch,
  Bell as LuBell, Calendar as LuCalendar, Mail as LuMail, Heart as LuHeart,
  Star as LuStar, Check as LuCheck, X as LuX, Plus as LuPlus, Minus as LuMinus,
  ChevronRight as LuChevronRight, ChevronLeft as LuChevronLeft,
  ChevronUp as LuChevronUp, ChevronDown as LuChevronDown,
  Pencil as LuPencil, Trash2 as LuTrash, Download as LuDownload, Upload as LuUpload,
  Eye as LuEye, Lock as LuLock, Menu as LuMenu, Sun as LuSun, Moon as LuMoon,
  Camera as LuCamera, Image as LuImage, File as LuFile, Folder as LuFolder,
} from 'lucide-react';

// ─── Phosphor ───
import {
  House as PhHome, User as PhUser, Gear as PhSettings, MagnifyingGlass as PhSearch,
  Bell as PhBell, Calendar as PhCalendar, Envelope as PhMail, Heart as PhHeart,
  Star as PhStar, Check as PhCheck, X as PhX, Plus as PhPlus, Minus as PhMinus,
  CaretRight as PhChevronRight, CaretLeft as PhChevronLeft,
  CaretUp as PhChevronUp, CaretDown as PhChevronDown,
  PencilSimple as PhPencil, Trash as PhTrash, DownloadSimple as PhDownload,
  UploadSimple as PhUpload, Eye as PhEye, Lock as PhLock, List as PhMenu,
  Sun as PhSun, Moon as PhMoon, Camera as PhCamera, Image as PhImage,
  File as PhFile, Folder as PhFolder,
} from '@phosphor-icons/react';

// ─── Tabler ───
import {
  IconHome as TbHome, IconUser as TbUser, IconSettings as TbSettings,
  IconSearch as TbSearch, IconBell as TbBell, IconCalendar as TbCalendar,
  IconMail as TbMail, IconHeart as TbHeart, IconStar as TbStar,
  IconCheck as TbCheck, IconX as TbX, IconPlus as TbPlus, IconMinus as TbMinus,
  IconChevronRight as TbChevronRight, IconChevronLeft as TbChevronLeft,
  IconChevronUp as TbChevronUp, IconChevronDown as TbChevronDown,
  IconPencil as TbPencil, IconTrash as TbTrash, IconDownload as TbDownload,
  IconUpload as TbUpload, IconEye as TbEye, IconLock as TbLock,
  IconMenu2 as TbMenu, IconSun as TbSun, IconMoon as TbMoon,
  IconCamera as TbCamera, IconPhoto as TbImage, IconFile as TbFile,
  IconFolder as TbFolder,
} from '@tabler/icons-react';

// ─── Heroicons (outline) ───
import {
  HomeIcon as HiHome, UserIcon as HiUser, Cog6ToothIcon as HiSettings,
  MagnifyingGlassIcon as HiSearch, BellIcon as HiBell, CalendarIcon as HiCalendar,
  EnvelopeIcon as HiMail, HeartIcon as HiHeart, StarIcon as HiStar,
  CheckIcon as HiCheck, XMarkIcon as HiX, PlusIcon as HiPlus, MinusIcon as HiMinus,
  ChevronRightIcon as HiChevronRight, ChevronLeftIcon as HiChevronLeft,
  ChevronUpIcon as HiChevronUp, ChevronDownIcon as HiChevronDown,
  PencilIcon as HiPencil, TrashIcon as HiTrash, ArrowDownTrayIcon as HiDownload,
  ArrowUpTrayIcon as HiUpload, EyeIcon as HiEye, LockClosedIcon as HiLock,
  Bars3Icon as HiMenu, SunIcon as HiSun, MoonIcon as HiMoon,
  CameraIcon as HiCamera, PhotoIcon as HiImage, DocumentIcon as HiFile,
  FolderIcon as HiFolder,
} from '@heroicons/react/24/outline';

export type IconLibraryId = 'lucide' | 'phosphor' | 'tabler' | 'heroicons';

export const ICON_LIBRARIES: { id: IconLibraryId; label: string; pkg: string }[] = [
  { id: 'lucide', label: 'Lucide', pkg: 'lucide-react' },
  { id: 'phosphor', label: 'Phosphor', pkg: '@phosphor-icons/react' },
  { id: 'tabler', label: 'Tabler', pkg: '@tabler/icons-react' },
  { id: 'heroicons', label: 'Heroicons', pkg: '@heroicons/react' },
];

export type IconName =
  | 'home' | 'user' | 'settings' | 'search' | 'bell' | 'calendar' | 'mail'
  | 'heart' | 'star' | 'check' | 'x' | 'plus' | 'minus'
  | 'chevron-right' | 'chevron-left' | 'chevron-up' | 'chevron-down'
  | 'pencil' | 'trash' | 'download' | 'upload' | 'eye' | 'lock' | 'menu'
  | 'sun' | 'moon' | 'camera' | 'image' | 'file' | 'folder';

export const ICON_NAMES: IconName[] = [
  'home', 'user', 'settings', 'search', 'bell', 'calendar', 'mail',
  'heart', 'star', 'check', 'x', 'plus', 'minus',
  'chevron-right', 'chevron-left', 'chevron-up', 'chevron-down',
  'pencil', 'trash', 'download', 'upload', 'eye', 'lock', 'menu',
  'sun', 'moon', 'camera', 'image', 'file', 'folder',
];

type IconComp = React.ComponentType<{ className?: string }>;

const REGISTRY: Record<IconLibraryId, Record<IconName, IconComp>> = {
  lucide: {
    home: LuHome, user: LuUser, settings: LuSettings, search: LuSearch,
    bell: LuBell, calendar: LuCalendar, mail: LuMail, heart: LuHeart,
    star: LuStar, check: LuCheck, x: LuX, plus: LuPlus, minus: LuMinus,
    'chevron-right': LuChevronRight, 'chevron-left': LuChevronLeft,
    'chevron-up': LuChevronUp, 'chevron-down': LuChevronDown,
    pencil: LuPencil, trash: LuTrash, download: LuDownload, upload: LuUpload,
    eye: LuEye, lock: LuLock, menu: LuMenu, sun: LuSun, moon: LuMoon,
    camera: LuCamera, image: LuImage, file: LuFile, folder: LuFolder,
  },
  phosphor: {
    home: PhHome, user: PhUser, settings: PhSettings, search: PhSearch,
    bell: PhBell, calendar: PhCalendar, mail: PhMail, heart: PhHeart,
    star: PhStar, check: PhCheck, x: PhX, plus: PhPlus, minus: PhMinus,
    'chevron-right': PhChevronRight, 'chevron-left': PhChevronLeft,
    'chevron-up': PhChevronUp, 'chevron-down': PhChevronDown,
    pencil: PhPencil, trash: PhTrash, download: PhDownload, upload: PhUpload,
    eye: PhEye, lock: PhLock, menu: PhMenu, sun: PhSun, moon: PhMoon,
    camera: PhCamera, image: PhImage, file: PhFile, folder: PhFolder,
  },
  tabler: {
    home: TbHome, user: TbUser, settings: TbSettings, search: TbSearch,
    bell: TbBell, calendar: TbCalendar, mail: TbMail, heart: TbHeart,
    star: TbStar, check: TbCheck, x: TbX, plus: TbPlus, minus: TbMinus,
    'chevron-right': TbChevronRight, 'chevron-left': TbChevronLeft,
    'chevron-up': TbChevronUp, 'chevron-down': TbChevronDown,
    pencil: TbPencil, trash: TbTrash, download: TbDownload, upload: TbUpload,
    eye: TbEye, lock: TbLock, menu: TbMenu, sun: TbSun, moon: TbMoon,
    camera: TbCamera, image: TbImage, file: TbFile, folder: TbFolder,
  },
  heroicons: {
    home: HiHome, user: HiUser, settings: HiSettings, search: HiSearch,
    bell: HiBell, calendar: HiCalendar, mail: HiMail, heart: HiHeart,
    star: HiStar, check: HiCheck, x: HiX, plus: HiPlus, minus: HiMinus,
    'chevron-right': HiChevronRight, 'chevron-left': HiChevronLeft,
    'chevron-up': HiChevronUp, 'chevron-down': HiChevronDown,
    pencil: HiPencil, trash: HiTrash, download: HiDownload, upload: HiUpload,
    eye: HiEye, lock: HiLock, menu: HiMenu, sun: HiSun, moon: HiMoon,
    camera: HiCamera, image: HiImage, file: HiFile, folder: HiFolder,
  },
};

interface IconLibraryCtx {
  library: IconLibraryId;
  setLibrary: (id: IconLibraryId) => void;
}

const Ctx = createContext<IconLibraryCtx>({ library: 'lucide', setLibrary: () => {} });

export function IconLibraryProvider({
  children,
  defaultLibrary = 'lucide',
}: {
  children: React.ReactNode;
  defaultLibrary?: IconLibraryId;
}) {
  const [library, setLibrary] = useState<IconLibraryId>(defaultLibrary);
  return <Ctx.Provider value={{ library, setLibrary }}>{children}</Ctx.Provider>;
}

export function useIconLibrary() {
  return useContext(Ctx);
}

export interface IconProps {
  name: IconName;
  /** Override the active library for a single instance. */
  library?: IconLibraryId;
  className?: string;
}

/**
 * <Icon name="home" /> — renders the icon from the currently selected library.
 * Default size is h-5 w-5; override via className.
 */
export function Icon({ name, library, className }: IconProps) {
  const ctx = useContext(Ctx);
  const active = library ?? ctx.library;
  const Comp = REGISTRY[active][name];
  if (!Comp) return null;
  return <Comp className={cn('h-5 w-5', className)} />;
}

export default Icon;