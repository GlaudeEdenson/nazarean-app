import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSquareInstagram,
  faTiktok,
  faSquareFacebook,
  faYoutube,
  faSpotify,
  faApple,
  faSquareWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import {
  faUser,
  faUsers,
  faRightFromBracket,
  faMoon,
  faSun,
  faSquareCaretDown,
  faUserTie,
  faHouse,
  faPen,
  faTrash,
  faAngleRight,
  faAngleLeft,
  faEye,
  faEyeSlash,
  faLock,
  faEnvelope,
  faPhone,
  faPersonMilitaryToPerson,
  faRepeat,
  faXmark,
  faBars,
  faMagnifyingGlass,
  faPlaceOfWorship,
  faMusic,
  faCross,
  faBrain,
  faLocationDot,
  faCalendar,
  faPlus,
  faPlay,
  faPause,
  faEuroSign,
  faShield,
} from "@fortawesome/free-solid-svg-icons";

interface props {
  style?: string;
}

export const InstagramIcon = ({ style }: props) => {
  return (
    <FontAwesomeIcon icon={faSquareInstagram} className={style} fill="white" />
  );
};
export const TikTokIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faTiktok} className={style} fill="white" />;
};
export const FaceBookIcon = ({ style }: props) => {
  return (
    <FontAwesomeIcon icon={faSquareFacebook} className={style} fill="white" />
  );
};
export const YoutubeIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faYoutube} className={style} fill="white" />;
};

export const SptifyIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faSpotify} className={style} fill="white" />;
};

export const AppleMusicIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faApple} className={style} fill="white" />;
};

export const UserIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faUser} className={style} fill="white" />;
};

export const UsersIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faUsers} className={style} fill="white" />;
};

export const AdminIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faUserTie} className={style} fill="white" />;
};

export const LogoutIcon = ({ style }: props) => {
  return (
    <FontAwesomeIcon icon={faRightFromBracket} className={style} fill="white" />
  );
};

export const MoonIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faMoon} className={style} fill="white" />;
};

export const SunIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faSun} className={style} fill="white" />;
};

export const SideBarControl = ({ style }: props) => {
  return (
    <FontAwesomeIcon icon={faSquareCaretDown} className={style} fill="white" />
  );
};

export const HomeIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faHouse} className={style} fill="white" />;
};

export const EditIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faPen} className={style} fill="white" />;
};

export const DeleteIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faTrash} className={style} fill="white" />;
};

export const ArrowRightIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faAngleRight} className={style} fill="white" />;
};

export const ArrowLeftIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faAngleLeft} className={style} fill="white" />;
};

export const EyeOpenIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faEye} className={style} fill="white" />;
};

export const EyeCloseIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faEyeSlash} className={style} fill="white" />;
};

export const LockIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faLock} className={style} fill="white" />;
};

export const EmailIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faEnvelope} className={style} fill="white" />;
};

export const PhoneIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faPhone} className={style} fill="white" />;
};

export const RoleIcon = ({ style }: props) => {
  return (
    <FontAwesomeIcon
      icon={faPersonMilitaryToPerson}
      className={style}
      fill="white"
    />
  );
};

export const LoopIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faRepeat} className={style} fill="white" />;
};

export const CloseIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faXmark} className={style} fill="white" />;
};

export const MenuIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faBars} className={style} fill="white" />;
};

export const SearchIcon = ({ style }: props) => {
  return (
    <FontAwesomeIcon icon={faMagnifyingGlass} className={style} fill="white" />
  );
};

export const WorshipsIcon = ({ style }: props) => {
  return (
    <FontAwesomeIcon icon={faPlaceOfWorship} className={style} fill="white" />
  );
};

export const MusicIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faMusic} className={style} fill="white" />;
};

export const SpiritualIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faCross} className={style} fill="white" />;
};

export const BrainIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faBrain} className={style} fill="white" />;
};

export const MapIcon = ({ style }: props) => {
  return (
    <FontAwesomeIcon icon={faLocationDot} className={style} fill="white" />
  );
};

export const WhatsappIcon = ({ style }: props) => {
  return (
    <FontAwesomeIcon icon={faSquareWhatsapp} className={style} fill="white" />
  );
};

export const EventIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faCalendar} className={style} />;
};

export const PlaylistIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faMusic} className={style} fill="white" />;
};

export const PlusIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faPlus} className={style} fill="white" />;
};

export const PlayIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faPlay} className={style} fill="white" />;
};

export const PauseIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faPause} className={style} fill="white" />;
};

export const EuroIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faEuroSign} className={style} fill="white" />;
};
export const SecurityIcon = ({ style }: props) => {
  return <FontAwesomeIcon icon={faShield} className={style} fill="white" />;
};
