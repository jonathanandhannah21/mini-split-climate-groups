/* Home dashboard page for Mini Split Climate Groups.
   The rooms and devices come from the integration's settings in Home Assistant. */
// Material Design Icons (Apache 2.0), https://pictogrammers.com/library/mdi/
const ICON = {
  ChevronRight: 'M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z',
  ChevronUp: 'M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z',
  ChevronDown: 'M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z',
  Account: 'M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z',
  AlertCircleOutline: 'M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z',
  BatteryAlertVariantOutline: 'M14 20H6V6H14M14.67 4H13V2H7V4H5.33C4.6 4 4 4.6 4 5.33V20.67C4 21.4 4.6 22 5.33 22H14.67C15.4 22 16 21.4 16 20.67V5.33C16 4.6 15.4 4 14.67 4M21 7H19V13H21V8M21 15H19V17H21V15Z',
  Bell: 'M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21',
  BlindsOpen: 'M3 2H21C21.55 2 22 2.45 22 3V5C22 5.55 21.55 6 21 6H20V7C20 7.55 19.55 8 19 8H13V10.17C14.17 10.58 15 11.7 15 13C15 14.66 13.66 16 12 16C10.34 16 9 14.66 9 13C9 11.69 9.84 10.58 11 10.17V8H5C4.45 8 4 7.55 4 7V6H3C2.45 6 2 5.55 2 5V3C2 2.45 2.45 2 3 2M12 12C11.45 12 11 12.45 11 13C11 13.55 11.45 14 12 14C12.55 14 13 13.55 13 13C13 12.45 12.55 12 12 12Z',
  Car: 'M5,11L6.5,6.5H17.5L19,11M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M18.92,6C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.28,5.42 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6Z',
  Cctv: 'M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z',
  ChevronLeft: 'M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z',
  DogSide: 'M19,3L15,7L18,10L19,9L20,10L22,8L19,5V3M3,7L2,8L5,11V14L4,15V21H6V18L8,15H15V21H17V11L14,8L13,9H5L3,7Z',
  DoorClosed: 'M16,11H18V13H16V11M12,3H19C20.11,3 21,3.89 21,5V19H22V21H2V19H10V5C10,3.89 10.89,3 12,3M12,5V19H19V5H12Z',
  DoorOpen: 'M12,3C10.89,3 10,3.89 10,5H3V19H2V21H22V19H21V5C21,3.89 20.11,3 19,3H12M12,5H19V19H12V5M5,11H7V13H5V11Z',
  TrashCan: 'M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M9,8H11V17H9V8M13,8H15V17H13V8Z',
  Recycle: 'M21.82,15.42L19.32,19.75C18.83,20.61 17.92,21.06 17,21H15V23L12.5,18.5L15,14V16H17.82L15.6,12.15L19.93,9.65L21.73,12.77C22.25,13.54 22.32,14.57 21.82,15.42M9.21,3.06H14.21C15.19,3.06 16.04,3.63 16.45,4.45L17.45,6.19L19.18,5.19L16.54,9.6L11.39,9.69L13.12,8.69L11.71,6.24L9.5,10.09L5.16,7.59L6.96,4.47C7.37,3.64 8.22,3.06 9.21,3.06M5.05,19.76L2.55,15.43C2.06,14.58 2.13,13.56 2.64,12.79L3.64,11.06L1.91,10.06L7.05,10.14L9.7,14.56L7.97,13.56L6.56,16H11V21H7.4C6.47,21.07 5.55,20.61 5.05,19.76Z',
  ShadeTopLight: 'M3 3H21V21H3V3M5 5V11H19V5H5Z',
  ShadeBottomLight: 'M3 3H21V21H3V3M5 13V19H19V13H5Z',
  EyeOffOutline: 'M2,5.27L3.28,4L20,20.72L18.73,22L15.65,18.92C14.5,19.3 13.28,19.5 12,19.5C7,19.5 2.73,16.39 1,12C1.69,10.24 2.79,8.69 4.19,7.46L2,5.27M12,9A3,3 0 0,1 15,12C15,12.35 14.94,12.69 14.83,13L11,9.17C11.31,9.06 11.65,9 12,9M12,4.5C17,4.5 21.27,7.61 23,12C22.18,14.08 20.79,15.88 19,17.19L17.58,15.76C18.94,14.82 20.06,13.54 20.82,12C19.17,8.64 15.76,6.5 12,6.5C10.91,6.5 9.84,6.68 8.84,7L7.3,5.47C8.74,4.85 10.33,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C12.69,17.5 13.37,17.43 14,17.29L11.72,15C10.29,14.85 9.15,13.71 9,12.28L5.6,8.87C4.61,9.72 3.78,10.78 3.18,12Z',
  Fire: 'M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z',
  Flash: 'M7,2V13H10V22L17,10H13L17,2H7Z',
  Garage: 'M19,20H17V11H7V20H5V9L12,5L19,9V20M8,12H16V14H8V12M8,15H16V17H8V15M16,18V20H8V18H16Z',
  Hanger: 'M12 4A3.5 3.5 0 0 0 8.5 7.5H10.5A1.5 1.5 0 0 1 12 6A1.5 1.5 0 0 1 13.5 7.5A1.5 1.5 0 0 1 12 9C11.45 9 11 9.45 11 10V11.75L2.4 18.2A1 1 0 0 0 3 20H21A1 1 0 0 0 21.6 18.2L13 11.75V10.85A3.5 3.5 0 0 0 15.5 7.5A3.5 3.5 0 0 0 12 4M12 13.5L18 18H6Z',
  Home: 'M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z',
  Leaf: 'M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z',
  LightSwitch: 'M8 6V18H16V6H8M14 10H10V8H14V10M19.4 1.6C19 1.2 18.5 1 18 1H6C5.5 1 5 1.2 4.6 1.6C4.2 2 4 2.5 4 3V21C4 21.5 4.2 22 4.6 22.4C5 22.8 5.5 23 6 23H18C18.5 23 19 22.8 19.4 22.4C19.8 22 20 21.5 20 21V3C20 2.5 19.8 2 19.4 1.6M18 21H6V3H18V21Z',
  LightbulbOn: 'M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1H13M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63Z',
  LightbulbOutline: 'M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z',
  Lock: 'M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z',
  LockOpenVariant: 'M18 1C15.24 1 13 3.24 13 6V8H4C2.9 8 2 8.89 2 10V20C2 21.11 2.9 22 4 22H16C17.11 22 18 21.11 18 20V10C18 8.9 17.11 8 16 8H15V6C15 4.34 16.34 3 18 3C19.66 3 21 4.34 21 6V8H23V6C23 3.24 20.76 1 18 1M10 13C11.1 13 12 13.89 12 15C12 16.11 11.11 17 10 17C8.9 17 8 16.11 8 15C8 13.9 8.9 13 10 13Z',
  LockQuestion: 'M12,1A5,5 0 0,0 7,6V8H6A2,2 0 0,0 4,10V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V10A2,2 0 0,0 18,8H17V6A5,5 0 0,0 12,1M12,2.9C13.71,2.9 15.1,4.29 15.1,6V8H8.9V6C8.9,4.29 10.29,2.9 12,2.9M12.19,10.5C13.13,10.5 13.88,10.71 14.42,11.12C14.96,11.54 15.23,12.1 15.23,12.8C15.23,13.24 15.08,13.63 14.79,14C14.5,14.36 14.12,14.64 13.66,14.85C13.4,15 13.23,15.15 13.14,15.32C13.05,15.5 13,15.72 13,16H11C11,15.5 11.1,15.16 11.29,14.92C11.5,14.68 11.84,14.4 12.36,14.08C12.62,13.94 12.83,13.76 13,13.54C13.14,13.33 13.22,13.08 13.22,12.8C13.22,12.5 13.13,12.28 12.95,12.11C12.77,11.93 12.5,11.85 12.19,11.85C11.92,11.85 11.7,11.92 11.5,12.06C11.34,12.2 11.24,12.41 11.24,12.69H9.27C9.22,12 9.5,11.4 10.05,11.04C10.59,10.68 11.3,10.5 12.19,10.5M11,17H13V19H11V17Z',
  Menu: 'M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z',
  Minus: 'M19,13H5V11H19V13Z',
  MusicNote: 'M12 3V13.55C11.41 13.21 10.73 13 10 13C7.79 13 6 14.79 6 17S7.79 21 10 21 14 19.21 14 17V7H18V3H12Z',
  Pause: 'M14,19H18V5H14M6,19H10V5H6V19Z',
  Paw: 'M8.35,3C9.53,2.83 10.78,4.12 11.14,5.9C11.5,7.67 10.85,9.25 9.67,9.43C8.5,9.61 7.24,8.32 6.87,6.54C6.5,4.77 7.17,3.19 8.35,3M15.5,3C16.69,3.19 17.35,4.77 17,6.54C16.62,8.32 15.37,9.61 14.19,9.43C13,9.25 12.35,7.67 12.72,5.9C13.08,4.12 14.33,2.83 15.5,3M3,7.6C4.14,7.11 5.69,8 6.5,9.55C7.26,11.13 7,12.79 5.87,13.28C4.74,13.77 3.2,12.89 2.41,11.32C1.62,9.75 1.9,8.08 3,7.6M21,7.6C22.1,8.08 22.38,9.75 21.59,11.32C20.8,12.89 19.26,13.77 18.13,13.28C17,12.79 16.74,11.13 17.5,9.55C18.31,8 19.86,7.11 21,7.6M19.33,18.38C19.37,19.32 18.65,20.36 17.79,20.75C16,21.57 13.88,19.87 11.89,19.87C9.9,19.87 7.76,21.64 6,20.75C5,20.26 4.31,18.96 4.44,17.88C4.62,16.39 6.41,15.59 7.47,14.5C8.88,13.09 9.88,10.44 11.89,10.44C13.89,10.44 14.95,13.05 16.3,14.5C17.41,15.72 19.26,16.75 19.33,18.38Z',
  Play: 'M8,5.14V19.14L19,12.14L8,5.14Z',
  Plus: 'M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z',
  Power: 'M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13',
  RollerShade: 'M20 19V3H4V19H2V21H22V19H20M6 19V13H11V14.8C10.6 15.1 10.2 15.6 10.2 16.2C10.2 17.2 11 18 12 18S13.8 17.2 13.8 16.2C13.8 15.6 13.5 15.1 13 14.8V13H18V19H6Z',
  RollerShadeClosed: 'M20 19V3H4V19H2V21H10.25C10.25 21.97 11.03 22.75 12 22.75S13.75 21.97 13.75 21H22V19H20M6 19V17H11V19H6M13 19V17H18V19H13Z',
  ShieldHome: 'M11,13H13V16H16V11H18L12,6L6,11H8V16H11V13M12,1L21,5V11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1Z',
  ShieldLock: 'M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.1 14.8,9.5V11C15.4,11 16,11.6 16,12.3V15.8C16,16.4 15.4,17 14.7,17H9.2C8.6,17 8,16.4 8,15.7V12.2C8,11.6 8.6,11 9.2,11V9.5C9.2,8.1 10.6,7 12,7M12,8.2C11.2,8.2 10.5,8.7 10.5,9.5V11H13.5V9.5C13.5,8.7 12.8,8.2 12,8.2Z',
  ShieldOffOutline: 'M1,4.27L3,6.27V11C3,16.55 6.84,21.74 12,23C13.87,22.54 15.57,21.56 16.97,20.24L19.23,22.5L20.5,21.22L2.28,3L1,4.27M12,21C8.25,20 5,15.54 5,11.22V8.27L15.59,18.86C14.53,19.89 13.3,20.65 12,21M21,5V11C21,13.28 20.35,15.5 19.23,17.4L17.77,15.95C18.54,14.5 19,12.84 19,11.22V6.3L12,3.18L7.16,5.34L5.65,3.82L12,1L21,5Z',
  ShowerHead: 'M20,20A1,1 0 0,1 21,21A1,1 0 0,1 20,22A1,1 0 0,1 19,21A1,1 0 0,1 20,20M16,20A1,1 0 0,1 17,21A1,1 0 0,1 16,22A1,1 0 0,1 15,21A1,1 0 0,1 16,20M12,20A1,1 0 0,1 13,21A1,1 0 0,1 12,22A1,1 0 0,1 11,21A1,1 0 0,1 12,20M8,20A1,1 0 0,1 9,21A1,1 0 0,1 8,22A1,1 0 0,1 7,21A1,1 0 0,1 8,20M4,20A1,1 0 0,1 5,21A1,1 0 0,1 4,22A1,1 0 0,1 3,21A1,1 0 0,1 4,20M6,17A1,1 0 0,1 7,18A1,1 0 0,1 6,19H6A1,1 0 0,1 5,18A1,1 0 0,1 6,17H6M10,17A1,1 0 0,1 11,18A1,1 0 0,1 10,19A1,1 0 0,1 9,18A1,1 0 0,1 10,17M14,17A1,1 0 0,1 15,18A1,1 0 0,1 14,19A1,1 0 0,1 13,18A1,1 0 0,1 14,17M18,17A1,1 0 0,1 19,18A1,1 0 0,1 18,19A1,1 0 0,1 17,18A1,1 0 0,1 18,17M8,14A1,1 0 0,1 9,15A1,1 0 0,1 8,16A1,1 0 0,1 7,15A1,1 0 0,1 8,14M12,14A1,1 0 0,1 13,15A1,1 0 0,1 12,16A1,1 0 0,1 11,15A1,1 0 0,1 12,14M16,14A1,1 0 0,1 17,15A1,1 0 0,1 16,16A1,1 0 0,1 15,15A1,1 0 0,1 16,14M19,12H5V10H19V12M17.92,9H6.08C6.5,6.5 8.5,4.5 11,4.08V2H13V4.08C15.5,4.5 17.5,6.5 17.92,9Z',
  SilverwareForkKnife: 'M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z',
  SkipNext: 'M16,18H18V6H16M6,18L14.5,12L6,6V18Z',
  Snowflake: 'M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z',
  Sofa: 'M12.5 7C12.5 5.89 13.39 5 14.5 5H18C19.1 5 20 5.9 20 7V9.16C18.84 9.57 18 10.67 18 11.97V14H12.5V7M6 11.96V14H11.5V7C11.5 5.89 10.61 5 9.5 5H6C4.9 5 4 5.9 4 7V9.15C5.16 9.56 6 10.67 6 11.96M20.66 10.03C19.68 10.19 19 11.12 19 12.12V15H5V12C5 10.9 4.11 10 3 10S1 10.9 1 12V17C1 18.1 1.9 19 3 19V21H5V19H19V21H21V19C22.1 19 23 18.1 23 17V12C23 10.79 21.91 9.82 20.66 10.03Z',
  Speaker: 'M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z',
  Stairs: 'M15,5V9H11V13H7V17H3V20H10V16H14V12H18V8H22V5H15Z',
  Television: 'M21,17H3V5H21M21,3H3A2,2 0 0,0 1,5V17A2,2 0 0,0 3,19H8V21H16V19H21A2,2 0 0,0 23,17V5A2,2 0 0,0 21,3Z',
  TimerSand: 'M6,2H18V8H18V8L14,12L18,16V16H18V22H6V16H6V16L10,12L6,8V8H6V2M16,16.5L12,12.5L8,16.5V20H16V16.5M12,11.5L16,7.5V4H8V7.5L12,11.5M10,6H14V6.75L12,8.75L10,6.75V6Z',
  TumbleDryer: 'M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8M8.11,10.5H10C9.76,11.88 10,12.67 10.58,13.29C11.68,14.36 12.16,15.71 11.89,17.5H10C10.24,16.12 10,15.33 9.42,14.71C8.32,13.64 7.85,12.29 8.11,10.5M12.11,10.5H14C13.76,11.88 14,12.67 14.58,13.29C15.68,14.36 16.16,15.71 15.89,17.5H14C14.24,16.12 14,15.33 13.42,14.71C12.32,13.64 11.85,12.29 12.11,10.5Z',
  TuneVariant: 'M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z',
  VolumeHigh: 'M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z',
  WashingMachine: 'M14.83,11.17C16.39,12.73 16.39,15.27 14.83,16.83C13.27,18.39 10.73,18.39 9.17,16.83L14.83,11.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,8A6,6 0 0,0 6,14A6,6 0 0,0 12,20A6,6 0 0,0 18,14A6,6 0 0,0 12,8Z',
  Water: 'M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z',
  WaterAlert: 'M10 3.25C10 3.25 16 10 16 14C16 17.31 13.31 20 10 20S4 17.31 4 14C4 10 10 3.25 10 3.25M20 7V13H18V7H20M18 17H20V15H18V17Z',
  WeatherNight: 'M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z',
  WeatherPartlyCloudy: 'M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z',
  WhiteBalanceSunny: 'M3.55 19.09L4.96 20.5L6.76 18.71L5.34 17.29M12 6C8.69 6 6 8.69 6 12S8.69 18 12 18 18 15.31 18 12C18 8.68 15.31 6 12 6M20 13H23V11H20M17.24 18.71L19.04 20.5L20.45 19.09L18.66 17.29M20.45 5L19.04 3.6L17.24 5.39L18.66 6.81M13 1H11V4H13M6.76 5.39L4.96 3.6L3.55 5L5.34 6.81L6.76 5.39M1 13H4V11H1M13 20H11V23H13',
  WifiOff: 'M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z',
  Wrench: 'M22.7,19L13.6,9.9C14.5,7.6 14,4.9 12.1,3C10.1,1 7.1,0.6 4.7,1.7L9,6L6,9L1.6,4.7C0.4,7.1 0.9,10.1 2.9,12.1C4.8,14 7.5,14.5 9.8,13.6L18.9,22.7C19.3,23.1 19.9,23.1 20.3,22.7L22.6,20.4C23.1,20 23.1,19.3 22.7,19Z',
};

// ---------------------------------------------------------------- look
const C = { ink: '#fdf6ea', sub: '#b3c6c5', bg: '#0f2327', card: '#1b363b', card2: '#274850', line: '#315158', heat: '#ff8f5e', cool: '#7fd0f5', lamp: '#ffcb6b', ok: '#9bdca0', alert: '#ff9d8a' };
const DAY = { sky: ['#5fb0de', '#a9d8ee', '#e6f4ee'], hill: '#7db073', tree: '#3f7a52', sun: '#fff6c2', shade: '#eadfca', hero: 'linear-gradient(#58acdf,#a9d8ee 62%,#dcefe6)', ridge: '#6fa869', heroInk: '#0c2a35' };
const EVE = { sky: ['#2d6370', '#d9936c', '#ffc98a'], hill: '#24474a', tree: '#163235', sun: '#fff0c9', shade: '#8c7d6a', hero: 'linear-gradient(180deg,#1f4a55 0%,#3f7076 38%,#c98a6b 78%,#f2b37c 100%)', ridge: '#5d6a62', heroInk: '#ffffff' };
const FURNITURE = {
  stairs: ['M170 152 V132 H194 V114 H218 V96 H242 V78 H268 V152Z', '#a9744a', 'M170 129 H196 V133 H170Z M194 111 H220 V115 H194Z M218 93 H244 V97 H218Z M242 75 H268 V79 H242Z', '#e2b27c'],
  sofa: ['M166 118 Q166 100 178 100 H262 Q274 100 274 118 V150 H166Z', '#b3563c', 'M160 116 Q170 110 174 124 V132 H266 V124 Q270 110 280 116 V152 H160Z', '#d47350'],
  bed: ['M168 92 H176 V152 H168Z M176 120 H276 V146 H176Z', '#7a5a48', 'M178 110 Q178 104 184 104 H204 Q210 104 210 112 V120 H178Z M204 118 H274 Q278 118 278 124 V140 H204Z', '#d9c7e8'],
  bunk: ['M168 66 H173 V152 H168Z M263 66 H268 V152 H263Z M168 96 H268 V103 H168Z M168 138 H268 V145 H168Z M240 66 H243 V138 H240Z', '#c98f5a', 'M175 86 H262 V96 H175Z M175 128 H262 V138 H175Z', '#f0d08a'],
  desk: ['M166 112 H276 V119 H166Z M172 119 H178 V152 H172Z M264 119 H270 V152 H264Z', '#b98a5c', 'M192 76 H242 V104 H192Z M212 104 H222 V112 H212Z', '#20393d'],
  toys: ['M170 130 H194 V152 H170Z M222 118 Q244 88 266 118 V152 H254 V134 Q244 122 234 134 V152 H222Z', '#e06b52', 'M176 110 H198 V130 H176Z M196 134 H214 V152 H196Z', '#f3c65b'],
};
const TABS = [['now', 'Now', 'Home'], ['rooms', 'Rooms', 'RollerShade'], ['climate', 'Climate', 'Fire'], ['security', 'Security', 'ShieldHome']];
const LIGHT_SCENES = { Bright: () => 100, Relax: (i, n) => (n > 1 ? [35, 75, 55][i % 3] : 55), Night: (i, n) => (n > 1 ? [0, 14, 0][i % 3] : 8), Off: () => 0 };
const GONE = ['unavailable', 'unknown', undefined];

const CSS = `
:host{display:block;height:100%;overflow-y:auto;-webkit-overflow-scrolling:touch;background:${C.bg}}
*{box-sizing:border-box}
.app{font-family:'Outfit',system-ui,sans-serif;color:${C.ink};background:${C.bg};font-size:16px;line-height:1.4;min-height:100%;padding-bottom:calc(26px + env(safe-area-inset-bottom))}
.wrap{max-width:480px;margin:0 auto}
.wide .wrap.multi{max-width:1240px}
main{padding:14px 16px 0;display:flex;flex-direction:column;gap:12px}
.cols{display:grid;gap:12px;align-items:start}
.wide .cols{grid-template-columns:repeat(auto-fill,minmax(350px,1fr))}
button,a.btn{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;text-decoration:none;-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible,[role=slider]:focus-visible{outline:3px solid ${C.lamp};outline-offset:2px}
button:disabled{cursor:default;opacity:.42}
h1,h2,h3,p{margin:0;font-weight:600}
svg{display:block;flex:none}
.top{padding:calc(14px + env(safe-area-inset-top)) 0 0}
.nav{display:flex;gap:4px;margin:0 16px;padding:4px;border-radius:20px;background:#0a1a1dcc;color:${C.ink}}
.nav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 0 5px;border-radius:16px;font-size:13px;font-weight:500;line-height:1.2}
.nav button.menu{flex:none;width:44px;justify-content:center}
.nav button[aria-current=page]{background:${C.lamp};color:#182c30}
.title{padding:16px 20px 0}.title h1{font-size:32px;line-height:1.1}.title div,.back div div{font-size:15px;color:${C.sub};margin-top:3px}
.back{display:flex;align-items:center;gap:12px;padding:2px 16px 4px}.back h1{font-size:28px;line-height:1.1}
.back>button{width:48px;height:48px;border-radius:50%;background:${C.card};display:flex;align-items:center;justify-content:center}
.card{background:${C.card};border-radius:24px;overflow:hidden}
.pad{padding:6px 16px}
.h2{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:10px 4px 0}.h2 h2{font-size:20px;line-height:1.2}.h2 span{font-size:14px;color:${C.sub}}
.row{display:flex;align-items:center;gap:12px;min-height:60px;width:100%;text-align:left}.row+.row{border-top:1px solid ${C.line}}
.row .t{flex:1;min-width:0;padding:8px 0}.row b{display:block;font-size:16px;font-weight:500;line-height:1.25}.row i{display:block;font-style:normal;font-size:14px;color:${C.sub};line-height:1.3}
.orb{flex:none;width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.tag{flex:none;font-size:14px;font-weight:500;border-radius:999px;padding:5px 11px}
.note{padding:0 4px;font-size:14px;font-weight:400;color:${C.sub}}
.pills{display:flex;flex-wrap:wrap;gap:6px}
.pill{display:flex;gap:7px;align-items:center;min-height:40px;border-radius:999px;padding:0 12px 0 9px;font-size:14px;font-weight:500}
.sec{display:flex;flex-direction:column;gap:7px}
.sh{display:flex;align-items:center;gap:7px;font-size:15px;line-height:1.2}.sh b{font-weight:600;flex:1}.sh span:last-child{color:${C.sub}}
.btns{display:flex;gap:6px}
.sc{flex:1 1 0;min-width:0;font-size:14px;font-weight:500;min-height:58px;border-radius:16px;padding:6px 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:${C.card2};color:${C.ink}}
.tune{flex:none;width:48px;min-height:52px;border:2px solid ${C.card2};border-radius:16px;display:flex;align-items:center;justify-content:center}
.fine{background:${C.bg};border-radius:18px;padding:12px;display:flex;flex-direction:column;gap:8px}
.wins{display:flex;justify-content:center;gap:8px}.wins>div{flex:1 1 0;min-width:0;max-width:104px;text-align:center;font-size:14px;font-weight:600;line-height:1.2}.wins i{display:block;font-style:normal;font-weight:400;font-size:13px;color:${C.sub}}
.win{position:relative;height:104px;border:3px solid #f6ead6;border-radius:5px;overflow:hidden;margin-bottom:6px;touch-action:pan-x;cursor:grab}
.bar{position:relative;height:52px;border-radius:16px;overflow:hidden;background:${C.card2};touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}
.bar .l{position:absolute;inset:0;display:flex;align-items:center;gap:10px;padding:0 16px 0 14px;font-weight:600;color:#fff;text-shadow:0 1px 3px #000a}
.bar .l b{flex:1;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar .f{position:absolute;inset:0 auto 0 0}.bar .k{position:absolute;top:12px;bottom:12px;width:3px;border-radius:4px;opacity:.6;background:#fff}
.g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.ell{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.seg{display:flex;gap:4px;background:${C.card};border-radius:999px;padding:4px}.seg button{flex:1;font-weight:600;min-height:44px;border-radius:999px}.seg button[aria-pressed=true]{background:${C.ink};color:#182c30}
.big{display:block;width:100%;font-weight:600;min-height:46px;border-radius:999px;background:${C.lamp};color:#2a1c05;padding:0 14px}
.dlg{position:fixed;inset:0;z-index:9;background:#061214c4;display:flex;align-items:center;justify-content:center;padding:20px}
.dlg>div{width:100%;max-width:380px;background:${C.card};border-radius:28px;padding:22px 20px 18px;display:flex;flex-direction:column;gap:14px}.dlg h2{font-size:21px;line-height:1.2}.dlg p{font-weight:400;color:#dcebe8;font-size:16px}
.dlg .b{display:flex;gap:8px}.dlg .b button{flex:1;min-height:48px;border-radius:999px;font-weight:600;background:${C.card2}}
.toast{position:fixed;left:16px;right:16px;bottom:calc(20px + env(safe-area-inset-bottom));z-index:10;max-width:440px;margin:0 auto;background:${C.ink};color:#182c30;border-radius:16px;padding:13px 16px;font-weight:500}
video{width:100%;border-radius:16px;background:#000;max-height:60vh}
.spin{flex:none;width:16px;height:16px;border-radius:50%;border:2.5px solid #ecdcc040;border-top-color:#ecdcc0}@media (prefers-reduced-motion:no-preference){.spin{animation:spin .9s linear infinite}}@keyframes spin{to{transform:rotate(1turn)}}
@media (prefers-reduced-motion:no-preference){.sc,.seg button,.nav button{transition:background-color .15s,color .15s}}
`;

// Fonts only load from the page itself, not from inside a component.
const font = new FontFace('Outfit', `url('${new URL('outfit.woff2', import.meta.url)}') format('woff2')`, { weight: '400 700', display: 'swap' });
document.fonts.add(font); font.load().catch(() => {});

// ------------------------------------------------------------- helpers
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ic = (n, s = 22, c = 'currentColor') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n] || ICON.Home}" fill="${c}"/></svg>`;
const orb = (n, c, s = 42) => `<span class="orb" style="width:${s}px;height:${s}px;background:${c}2b;color:${c}">${ic(n, Math.round(s * 0.52))}</span>`;
const avg = (a) => Math.round(a.reduce((x, y) => x + y, 0) / (a.length || 1));
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const ago = (ms) => { const m = Math.round(ms / 60000); return m < 1 ? 'just now' : m < 60 ? `${m} min` : m < 1440 ? `${Math.round(m / 60)} hr` : `${Math.round(m / 1440)} days`; };
const clock = (d) => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

/** Update `to` in place so focus, video playback and drags survive a redraw. */
function morph(from, to) {
  const a = [...from.childNodes], b = [...to.childNodes];
  b.forEach((n, i) => {
    const o = a[i];
    if (!o) from.appendChild(n);
    else if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) from.replaceChild(n, o);
    else if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; }
    else {
      for (const { name } of [...o.attributes]) if (!n.hasAttribute(name)) o.removeAttribute(name);
      for (const { name, value } of [...n.attributes]) if (o.getAttribute(name) !== value) o.setAttribute(name, value);
      morph(o, n);
    }
  });
  a.slice(b.length).forEach((n) => n.remove());
}

// ---------------------------------------------------------------- page
class HomeDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS}</style><div class="app"></div>`;
    this.app = this.shadowRoot.querySelector('.app');
    this.view = 'now'; this.floor = null; this.sel = null; this.openPanels = {}; this.held = {}; this.filter = 'All';
    this.app.addEventListener('click', (e) => {
      const el = e.target.closest('[data-f]');
      if (el && !el.disabled) { const f = this.fns[el.dataset.f]; if (f) { f(e); this.draw(); } }
    });
    this.app.addEventListener('pointerdown', (e) => this.dragStart(e));
    this.app.addEventListener('keydown', (e) => this.dragKey(e));
  }
  connectedCallback() {
    this.size = new ResizeObserver(() => { const w = this.clientWidth > 820; if (w !== this.isWide) { this.isWide = w; this.draw(); } });
    this.size.observe(this);
    this.tick = setInterval(() => { this.draw(); if (this.view === 'cameras') this.loadEvents(); }, 30000);
    this.draw();
  }
  disconnectedCallback() { clearInterval(this.tick); this.size?.disconnect(); }
  set hass(h) { this._hass = h; this.queue(); }
  get hass() { return this._hass; }
  set narrow(v) { this._narrow = v; this.queue(); }
  set panel(p) { this.cfg = p?.config || {}; this.queue(); }
  set route(r) {
    const v = (r?.path || '').replace(/^\//, '') || 'now', known = [...TABS.map((t) => t[0]), 'cameras', 'upkeep'];
    const next = known.includes(v) ? v : 'now';
    if (next !== this.view) { this.view = next; this.scrollTop = 0; if (next === 'cameras') this.loadEvents(); }
    this.queue();
  }
  go(view) {
    const base = location.pathname.split('/')[1];
    history.pushState(null, '', `/${base}/${view}`);
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
    if (this.view !== view) { this.view = view; this.scrollTop = 0; if (view === 'cameras') this.loadEvents(); }
  }
  leave(path) { history.pushState(null, '', path); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
  fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail })); }

  // --- state
  st(id) { return id ? this.hass.states[id] : undefined; }
  up(id) { const s = this.st(id); return !!s && !GONE.includes(s.state); }
  /** A value just set by hand is shown until the device has had time to report it. */
  hold(key, value, ms = 20000) { this.held[key] = { value, until: Date.now() + ms }; }
  now(key, real) { const h = this.held[key]; if (!h) return real; if (h.until < Date.now() || h.value === real) { delete this.held[key]; return real; } return h.value; }
  async call(domain, service, data) {
    try { await this.hass.callService(domain, service, data); }
    catch (e) { this.held = {}; this.say(e?.message || 'That did not work. Please try again.'); }
  }
  say(text) { this.toast = text; clearTimeout(this.toastT); this.toastT = setTimeout(() => { this.toast = null; this.draw(); }, 5000); this.draw(); }
  ask(title, body, ok, run) { this.dlg = { title, body, ok, run }; }
  on(f) { this.fns.push(f); return `data-f="${this.fns.length - 1}"`; }

  // --- sliders: a drag must start sideways (bars) or up and down (windows), so scrolling never moves anything
  slider(o) {
    this.sl.push(o);
    return `data-s="${this.sl.length - 1}" role="slider" tabindex="0" aria-label="${esc(o.label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${o.value}"${o.tall ? ' aria-orientation="vertical"' : ''}`;
  }
  dragStart(e) {
    const el = e.target.closest('[data-s]'); if (!el || e.button) return;
    const o = this.sl[el.dataset.s], box = el.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY;
    let live = false, v = o.value;
    const at = (ev) => Math.round(clamp(o.tall ? (ev.clientY - box.top) / box.height * 100 : (ev.clientX - box.left) / box.width * 100));
    const move = (ev) => {
      if (!live) { const dx = Math.abs(ev.clientX - x0), dy = Math.abs(ev.clientY - y0); if ((o.tall ? dy : dx) < 7) return; live = true; el.setPointerCapture?.(ev.pointerId); }
      v = at(ev); this.dragging = true; o.show(v); this.draw();
    };
    const end = (ev) => {
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', end); el.removeEventListener('pointercancel', end);
      this.dragging = false;
      const still = Math.hypot(ev.clientX - x0, ev.clientY - y0) < 7;
      if (ev.type === 'pointerup' && (live || still)) { if (!live) v = at(ev); v = v < 3 ? 0 : v > 97 ? 100 : v; o.show(v); o.done(v); } else if (live) this.held = {};
      this.draw();
    };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
  dragKey(e) {
    const el = e.target.closest('[data-s]'); if (!el) return;
    const step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key]; if (!step) return;
    e.preventDefault(); const o = this.sl[el.dataset.s], v = clamp(o.value + (o.tall ? -step : step)); o.show(v); o.done(v); this.draw();
  }

  // --- drawing
  queue() { if (this.queued) return; this.queued = true; requestAnimationFrame(() => { this.queued = false; if (!this.dragging) this.draw(); }); }
  draw() {
    if (!this._hass || !this.cfg || !this.isConnected) return;
    if (!Array.isArray(this.cfg.rooms)) { this.app.textContent = 'This page has no rooms yet. Add them in Settings, Devices & services, Mini Split Climate Groups.'; return; }
    this.fns = []; this.sl = [];
    const sun = this.st('sun.sun'); this.day = sun ? sun.state === 'above_horizon' : (new Date().getHours() + 5) % 24 > 11; this.sky = this.day ? DAY : EVE;
    let body; try { body = this[`view_${this.view}`](); } catch (e) { console.error('home dashboard', e); body = `<div class="top">${this.nav()}</div><main><p class="note">This view could not be drawn: ${esc(e.message)}</p></main>`; }
    const d = this.dlg;
    if (d) body += `<div class="dlg" role="dialog" aria-modal="true" aria-label="${esc(d.title)}"><div><h2>${esc(d.title)}</h2><p>${esc(d.body)}</p><div class="b"><button ${this.on(() => { this.dlg = null; })}>Cancel</button><button style="background:${C.lamp};color:#2a1c05" ${this.on(() => { this.dlg = null; d.run(); })}>${esc(d.ok)}</button></div></div></div>`;
    if (this.video) body += `<div class="dlg" role="dialog" aria-modal="true" aria-label="Video"><div><h2>${esc(this.video.title)}</h2><video src="${esc(this.video.url)}" controls autoplay playsinline muted></video><div class="b"><button ${this.on(() => { this.video = null; })}>Close</button></div></div></div>`;
    if (this.toast) body += `<div class="toast" role="status">${esc(this.toast)}</div>`;
    const t = document.createElement('template'); t.innerHTML = body;
    this.app.classList.toggle('wide', !!this.isWide);
    morph(this.app, t.content);
  }
  nav() {
    const menu = this._narrow ? `<button class="menu" aria-label="Open the Home Assistant menu" ${this.on(() => this.fire('hass-toggle-menu'))}>${ic('Menu', 24)}</button>` : '';
    return `<nav class="nav" aria-label="Views">${menu}${TABS.map(([v, n, i]) => `<button ${v === this.view ? 'aria-current="page"' : ''} ${this.on(() => this.go(v))}>${ic(i, 20)}${n}</button>`).join('')}</nav>`;
  }
  head(title, sub) { return `<div class="top">${this.nav()}<div class="title"><h1>${title}</h1><div>${sub}</div></div></div>`; }
  headBack(title, sub) { return `<div class="top"><div class="back"><button aria-label="Back" ${this.on(() => this.go('now'))}>${ic('ChevronLeft', 26)}</button><div><h1>${title}</h1><div>${sub}</div></div></div></div>`; }
  h2(t, r = '') { return `<div class="h2"><h2>${t}</h2><span>${r}</span></div>`; }
  row(i, c, a, b, tag = '', tc = C.sub, f) { const el = f ? 'button' : 'div'; return `<${el} class="row" ${f ? this.on(f) : ''}>${orb(i, c)}<span class="t"><b>${esc(a)}</b><i>${esc(b)}</i></span>${tag ? `<span class="tag" style="background:${tc}26;color:${tc}">${esc(tag)}</span>` : ''}</${el}>`; }
  bar(label, icon, value, txt, fill, o) {
    return `<div class="bar" ${this.slider({ label, value, ...o })}><span class="f" style="width:${value}%;background:${fill}"></span><span class="k" style="left:clamp(2px, calc(${value}% - 9px), calc(100% - 9px))"></span><span class="l">${ic(icon, 22)}<b>${esc(o.name)}</b><span>${txt}</span></span></div>`;
  }

  // --- rooms
  room(r) {
    const shades = (r.shades || []).filter((s) => s.entity), lights = (r.lights || []).filter((l) => l.entity);
    const sv = shades.map((s) => this.now(s.entity, this.up(s.entity) ? 100 - (this.st(s.entity).attributes.current_position ?? (this.st(s.entity).state === 'open' ? 100 : 0)) : 0));
    const tv = shades.map((s) => (s.top && this.up(s.top) ? this.now(s.top, this.st(s.top).attributes.current_position ?? 0) : 0));
    const lv = lights.map((l) => this.now(l.entity, this.st(l.entity)?.state === 'on' ? Math.max(1, Math.round((this.st(l.entity).attributes.brightness ?? 255) / 2.55)) : 0));
    return { ...r, shades, lights, sv, tv, lv, s: avg(sv), l: lights.length ? avg(lv) : 0, heat: this.unit(r) };
  }
  unit(r) {
    if (!r.climate) return null;
    const u = this.st(r.climate);
    for (const g of this.cfg.climate || []) {
      const s = this.st(g.entity), m = s?.attributes.members?.find((x) => x.climate_entity === r.climate);
      if (m) return this.member(s, m, u);
    }
    if (!u) return null;
    const on = !['off', ...GONE].includes(u.state);
    return { entity: r.climate, on, target: u.attributes.temperature == null ? null : this.now(`t:${r.climate}`, Math.round(u.attributes.temperature)), text: GONE.includes(u.state) ? 'Offline' : on ? 'On' : 'Off', now: u.attributes.current_temperature, state: GONE.includes(u.state) ? 'gone' : on ? 'run' : 'off', mode: u.state };
  }
  member(g, m, u) {
    const a = g.attributes, now = m.current_temp ?? u?.attributes.current_temperature;
    const running = m.is_available && m.is_on, mode = u && u.state !== 'off' ? u.state : a.group_mode;
    const target = this.now(`t:${g.entity_id}:${m.id}`, a.standby && running && u?.attributes.temperature != null ? Math.round(u.attributes.temperature) : Math.round(m.target_temp));
    let state = 'ok', text = 'At target';
    if (!m.is_available) [state, text] = ['gone', 'Offline'];
    else if (a.automation && m.paused) [state, text] = ['off', 'Paused'];
    else if (a.automation && m.status === 'wants_heat') [state, text] = ['wait', 'Waiting to heat'];
    else if (a.automation && m.status === 'wants_cool') [state, text] = ['wait', 'Waiting to cool'];
    else if (a.automation && a.mode_lock && !running && (a.mode_lock === 'heat' ? now > target + 1 : now < target - 1)) [state, text] = ['ok', a.mode_lock === 'heat' ? 'Warm enough' : 'Cool enough'];
    else if (running) {
      const busy = mode === 'heat' ? now < target : mode === 'cool' ? now > target : true;
      [state, text] = busy ? ['run', { heat: 'Heating', cool: 'Cooling' }[mode] || 'On'] : m.steady && a.automation ? ['ok', 'Holding steady'] : ['ok', { heat: 'On heat, warm enough', cool: 'On cool, cool enough' }[mode] || 'On'];
    } else if (!a.automation) [state, text] = ['off', 'Off'];
    return { now, target, state, text, mode, on: running, wants: m.wanted_mode, group: g.entity_id, id: m.id, standby: a.standby, entity: m.climate_entity, sensor: m.temp_sensor, lost: m.sensor_problem ? { kind: m.sensor_problem, since: m.sensor_last_seen } : null };
  }
  /** The graph of what the room's temperature comes from: its sensor, or else the unit itself. */
  history(h) { this.fire('hass-more-info', { entityId: h.sensor || h.entity, view: 'history' }); }
  /** Shown wherever a room's heat is, while its sensor is set aside and the unit's own reading is used. */
  lostIcon(h, s) { return h?.lost ? `<span class="lost" style="flex:none;display:flex;color:${C.alert}">${ic('AlertCircleOutline', s)}</span>` : ''; }
  lostText(h) {
    const d = new Date(h.lost.since), old = Date.now() - d > 864e5;
    return `Sensor ${h.lost.kind === 'offline' ? 'offline' : 'silent'}${isNaN(d) || !h.lost.since ? '' : ` since ${old ? `${d.toLocaleDateString([], { month: 'short', day: 'numeric' })}, ` : ''}${clock(d)}`}. Using the heat pump’s reading.`;
  }
  lostNote(h, css = '') { return h?.lost ? `<div role="status" style="display:flex;align-items:center;gap:8px;font-size:14px;line-height:1.3;padding:10px 12px;border-radius:14px;background:${C.alert}26;${css}">${this.lostIcon(h, 20)}<span style="flex:1;min-width:0">${this.lostText(h)}</span></div>` : ''; }
  lostSensors() { return (this.cfg.climate || []).flatMap((g) => { const s = this.st(g.entity); return (s?.attributes.members || []).map((m) => ({ m, h: this.member(s, m, this.st(m.climate_entity)) })).filter((x) => x.h.lost); }); }
  heatColor(h) { return { run: h.mode === 'cool' ? C.cool : C.heat, wait: h.wants === 'heat' ? C.heat : C.cool, ok: C.sub, off: C.sub, gone: C.sub }[h.state]; }
  /** Icon for a room's heat pump: a power sign while it is off, even when that is because the room is warm enough. */
  heatIcon(h) { return { wait: 'TimerSand', off: 'Power', gone: 'WifiOff' }[h.state] || (h.state === 'ok' && !h.on ? 'Power' : h.mode === 'cool' ? 'Snowflake' : 'Fire'); }
  /** The house picture leaves the icon out while a unit is simply off. */
  houseHeat(h) { return this.lostIcon(h, 15) + (h && this.heatIcon(h) !== 'Power' ? `<span style="flex:none;display:flex;color:${['run', 'wait'].includes(h.state) ? this.heatColor(h) : '#8fa6a6'}">${ic(this.heatIcon(h), 14)}</span>` : ''); }
  /** Minutes a group stays in heat or cool before it may switch. */
  switchTime(g, a) {
    if (a.mode_hold == null) return '';
    const steps = [0, 5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240], key = `mh:${g.entity}`, v = this.now(key, a.mode_hold), skipped = this.now(`${key}:skip`, a.mode_hold_until) !== a.mode_hold_until, left = skipped || a.mode_lock ? 0 : Math.ceil((Date.parse(a.mode_hold_until) - Date.now()) / 6e4), sq = 'width:44px;height:44px;display:flex;align-items:center;justify-content:center';
    const go = (n) => {
      if (n == null) return;
      this.hold(key, n, 15000); this.waits = this.waits || {}; clearTimeout(this.waits[key]);
      this.waits[key] = setTimeout(() => this.call('mini_split_climate_groups', 'set_mode_hold', { entity_id: g.entity, mode_hold: n }), 900);
    };
    const less = steps.filter((n) => n < v).pop(), more = steps.find((n) => n > v), dim = (n) => (n == null ? 'opacity:.35;' : '');
    return `<div style="border-top:1px solid ${C.line};padding:12px 0;display:flex;align-items:center;gap:8px"><span style="flex:none;width:36px;display:flex;justify-content:center;color:${C.sub}">${ic('TimerSand', 20)}</span><div style="flex:1;min-width:0"><div style="font-size:15px;font-weight:600;line-height:1.25">Stay at least</div><div style="font-size:14px;line-height:1.3;color:${C.sub}">${a.automation && left > 0 ? `Can switch in ${left} min` : a.automation && a.mode_lock ? `Locked to ${a.mode_lock}` : 'In heat or cool'}</div>${a.automation && left > 0 ? `<button aria-label="Skip the wait for ${esc(g.name)}" style="font-size:14px;color:${C.lamp};min-height:44px;text-align:left" ${this.on(() => { this.hold(`${key}:skip`, 'skipped', 8000); this.call('mini_split_climate_groups', 'skip_mode_hold', { entity_id: g.entity }); })}>Skip the wait</button>` : ''}</div><div style="flex:none;display:flex;align-items:center;border-radius:16px;background:${C.card2};color:${C.sub}"><button aria-label="Shorter wait for ${esc(g.name)}" ${less == null ? 'disabled' : ''} ${this.on(() => go(less))} style="${dim(less)}${sq}">${ic('Minus', 20)}</button><span style="width:52px;text-align:center;font-size:16px;font-weight:600;color:${C.ink}">${v ? `${v} min` : 'None'}</span><button aria-label="Longer wait for ${esc(g.name)}" ${more == null ? 'disabled' : ''} ${this.on(() => go(more))} style="${dim(more)}${sq}">${ic('Plus', 20)}</button></div></div>`;
  }
  /** Quick taps add up and are sent once. */
  bump(h, d) {
    const key = h.group ? `t:${h.group}:${h.id}` : `t:${h.entity}`, v = clamp(h.target + d, 60, 85);
    this.hold(key, v, 15000); this.waits = this.waits || {}; clearTimeout(this.waits[key]);
    this.waits[key] = setTimeout(() => {
      if (h.group) this.call('mini_split_climate_groups', 'set_target_temperature', { entity_id: h.group, member_id: h.id, temperature: v });
      if (!h.group || (h.standby && h.on)) this.call('climate', 'set_temperature', { entity_id: h.entity, temperature: v });
    }, 900);
  }
  stepper(name, h) {
    const sq = 'width:44px;height:44px;display:flex;align-items:center;justify-content:center';
    return `<div style="flex:none;display:flex;align-items:center;border-radius:16px;background:${C.card2};color:${this.heatColor(h)}"><button aria-label="Lower ${esc(name)} target" ${this.on(() => this.bump(h, -1))} style="${sq}">${ic('Minus', 20)}</button><span style="width:36px;text-align:center;font-size:20px;font-weight:600;color:${C.ink}">${h.target}°</span><button aria-label="Raise ${esc(name)} target" ${this.on(() => this.bump(h, 1))} style="${sq}">${ic('Plus', 20)}</button></div>`;
  }
  heatChip(r) {
    const h = r.heat, k = `${r.name}he`, open = this.isOpen(k); if (!h) return '';
    const [bg, fg, i] = { gone: [C.card2, C.sub, 'WifiOff'], off: [C.card2, C.ink, 'Power'], ok: [C.card2, C.ink, this.heatIcon(h)], wait: [`${C.cool}33`, C.cool, 'TimerSand'], run: h.mode === 'cool' ? [C.cool, '#0c2a35', 'Snowflake'] : [C.heat, '#33160a', 'Fire'] }[h.state];
    return `<button style="flex:none;display:flex;align-items:center;gap:6px;min-height:44px;font-size:15px;font-weight:600;border-radius:999px;padding:0 10px;background:${bg};color:${fg}" aria-expanded="${open}" aria-label="${esc(r.name)} temperature" ${this.on(() => { this.openPanels[k] = !open; })}>${h.lost ? `<span class="lost" style="display:flex">${ic('AlertCircleOutline', 20)}</span>` : ''}${ic(i, 20)}${h.now != null ? `${Math.round(h.now)}°` : 'Offline'}${ic(open ? 'ChevronUp' : 'ChevronDown', 18)}</button>`;
  }
  heatPanel(r) {
    const h = r.heat; if (!h || !this.isOpen(`${r.name}he`)) return h?.lost ? this.lostNote(h) : '<div hidden></div>'; // keeps the rows below in place
    return `<div class="fine" style="flex-direction:row;flex-wrap:wrap;align-items:center;gap:10px">${this.lostNote(h, 'flex:1 0 100%;box-sizing:border-box;')}<div style="flex:1;min-width:0"><div style="font-weight:600;line-height:1.25">Heat pump</div><div style="font-size:14px;line-height:1.3;color:${this.heatColor(h)}">${h.text}</div><div style="display:flex;flex-wrap:wrap;column-gap:16px"><button style="font-size:14px;color:${C.lamp};min-height:40px;text-align:left" ${this.on(() => this.history(h))}>${h.now != null ? `${Math.round(h.now)}° now, history` : 'History'}</button><button style="font-size:14px;color:${C.lamp};min-height:40px;text-align:left" ${this.on(() => this.go('climate'))}>Heat, cool or off</button></div></div>${h.target != null && h.state !== 'gone' ? this.stepper(r.name, h) : ''}</div>`;
  }
  /** One long room, left to right: dining table, couch, kitchen, front door. A light with `spot` drives only its own lamp. */
  openPlan(r) {
    const k = this.sky, u = `o${this.gid = (this.gid || 0) + 1}`, any = r.lights.some((l) => l.spot);
    const lv = (spot) => { const v = r.lights.map((l, i) => (!any || l.spot === spot ? r.lv[i] : null)).filter((x) => x != null); return v.length ? avg(v) : 0; };
    const L = { door: lv('door'), couch: lv('couch'), table: lv('table'), kitchen: lv('kitchen') }, on = (v) => (v > 0 ? 0.35 + v / 100 * 0.65 : 0), bulb = (v) => (v > 0 ? '#fff3cf' : '#6b6258');
    const glow = (x, y, v, s = 62) => `<ellipse cx="${x}" cy="${y}" rx="${s}" ry="${s * 1.15}" fill="url(#${u}g)" opacity="${on(v)}"/>`;
    const pend = (x, y, v) => `<path d="M${x} 0 V${y - 10}" stroke="#2a2320" stroke-width="1.5"/><path d="M${x - 12} ${y} a12 12 0 0 1 24 0Z" fill="${bulb(v)}"/>`;
    const day = this.day ? 0.12 + (100 - r.s) / 100 * 0.3 : 0, wash = (L.door + L.couch + L.table + L.kitchen) / 400 * 0.25;
    const win = (id, x, w, at) => {
      const S = r.shades.map((s, i) => (!r.shades.some((q) => q.spot) || s.spot === at ? [r.sv[i], r.tv[i]] : null)).filter(Boolean), y = 24, h = 58;
      const bot = avg(S.length ? S.map((s) => s[0]) : [0]), top = avg(S.length ? S.map((s) => s[1]) : [0]), a = y + top / 100 * h, b = Math.max(a + 5, y + bot / 100 * h);
      let pl = ''; for (let q = a + 7; q < b - 3; q += 7) pl += `<path d="M${x} ${q} h${w}" stroke="#7d6a4e" stroke-opacity=".35"/>`;
      return `<clipPath id="${u}${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/></clipPath><g clip-path="url(#${u}${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${u}s)"/>${id === 'a' ? `<circle cx="${x + w * 0.72}" cy="${y + 33}" r="7" fill="${k.sun}"/>` : ''}<path d="M${x} ${y + 46} q${w / 4} -14 ${w / 2} -3 t${w / 2} -2 v20 h-${w}Z" fill="${k.hill}"/><path d="M${x + 8} ${y + h} l5 -20 l5 20Z M${x + w - 16} ${y + h} l5 -24 l5 24Z" fill="${k.tree}"/>${[1, 2].map((n) => `<path d="M${x + w * n / 3} ${y} v${h}" stroke="#f6ead6" stroke-width="2.5"/>`).join('')}<rect x="${x}" y="${a}" width="${w}" height="${b - a}" fill="#ecdcc0"/>${pl}<rect x="${x}" y="${b - 3}" width="${w}" height="4" fill="#8a6d4a"/>${top > 2 ? `<rect x="${x}" y="${a - 2}" width="${w}" height="4" fill="#8a6d4a"/>` : ''}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="none" stroke="#f6ead6" stroke-width="4"/><rect x="${x - 5}" y="${y + h}" width="${w + 10}" height="5" rx="1.5" fill="#f6ead6"/>`;
    };
    const d = this.doorsOf(r.name)[0], door = d ? this.doorArt(d, this.door(d).open, 46, 96).replace('<svg ', '<svg x="294" y="56" ') : '';
    const chair = (x, f) => `<path d="M${x} 104 v44 M${x} 126 h${f * 13} M${x + f * 12} 126 v22" fill="none" stroke="#7a4f33" stroke-width="3.5" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 358 172" width="100%" height="172" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="background:${esc(r.wall || '#4f5a5c')}"><defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k.sky[0]}"/><stop offset=".6" stop-color="${k.sky[1]}"/><stop offset="1" stop-color="${k.sky[2]}"/></linearGradient><radialGradient id="${u}g"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".95"/><stop offset=".4" stop-color="#ffc765" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>
<rect width="358" height="172" fill="#fff6e2" fill-opacity="${day}"/><rect width="358" height="172" fill="#ffb95e" fill-opacity="${wash}"/><rect y="146" width="358" height="26" fill="#6d4a35"/><rect y="143" width="358" height="4" fill="#fff" fill-opacity=".22"/>
${win('b', 13, 64, 'table')}${win('a', 99, 94, 'couch')}
${door}
<g transform="translate(15 0)"><path d="M90 122 V112 Q90 104 98 104 H164 Q172 104 172 112 V130 H90Z" fill="#b5533a"/><path d="M82 122 Q82 115 89 115 Q95 115 95 122 V127 H167 V122 Q167 115 173 115 Q180 115 180 122 V148 H82Z" fill="#d9744f"/></g>
<g transform="translate(-198 0)">${chair(215, 1)}${chair(271, -1)}<rect x="222" y="117" width="42" height="5" rx="2" fill="#a9724a"/><path d="M243 122 v24 M233 147 h20" stroke="#7a4f33" stroke-width="4"/><path d="M238 117 v-6 h10 v6Z" fill="#5f9a62"/></g>
<g transform="translate(-76 0)"><rect x="286" y="107" width="40" height="41" fill="#4d7d85"/><rect x="290" y="111" width="32" height="33" rx="2" fill="#39474b"/><rect x="294" y="122" width="24" height="15" rx="2" fill="#c98a4a" fill-opacity="${L.kitchen > 0 ? 0.7 : 0.3}"/><path d="M294 116 h24" stroke="#cfd8d6" stroke-width="2"/><rect x="284" y="102" width="44" height="5" rx="1.5" fill="#f6ead6"/><path d="M296 102 v-9 h15 v9Z M311 95 h8" fill="#b5533a" stroke="#b5533a" stroke-width="2.5"/><rect x="330" y="50" width="25" height="98" rx="3" fill="#e4e9e6"/><path d="M330 84 h25" stroke="#9fb0ae" stroke-width="1.5"/><path d="M334 66 v11 M334 92 v18" stroke="#7f9698" stroke-width="2.5" stroke-linecap="round"/></g>${[[45, L.table], [146, L.couch], [244, L.kitchen], [317, L.door]].map(([x, v]) => glow(x, 40, v, 66) + pend(x, 36, v)).join('')}</svg>`;
  }
  scene(r) {
    if (r.picture === 'openplan') return this.openPlan(r);
    const k = this.sky, f = FURNITURE[r.picture] || FURNITURE.sofa, lit = Math.min(1, r.l / 70), wash = r.l / 100 * 0.42, day = this.day ? 0.12 + (100 - r.s) / 100 * 0.3 : 0;
    const top = 20 + avg(r.tv.length ? r.tv : [0]) * 1.04, bot = 20 + Math.max(5, r.s * 1.04), h = Math.max(5, bot - top), id = `x${this.gid = (this.gid || 0) + 1}`;
    let pleats = ''; for (let y = 28; y < 122; y += 8) pleats += `<rect x="22" y="${y}" width="128" height="1" fill="#7d6a4e" fill-opacity=".35"/>`;
    const win = r.noWindow ? '' : `<g clip-path="url(#wn)"><rect x="22" y="20" width="128" height="104" fill="url(#sk)"/><circle cx="118" cy="82" r="11" fill="${k.sun}"/><path d="M22 104 Q48 82 74 98 T124 92 T152 100 V126 H22Z" fill="${k.hill}"/><path d="M34 124 L42 92 L50 124Z M56 124 L66 84 L76 124Z M124 124 L132 90 L140 124Z" fill="${k.tree}"/><path d="M86 20 V124" stroke="#f6ead6" stroke-width="4"/>
<g clip-path="url(#sh)"><rect x="22" y="20" width="128" height="104" fill="#ecdcc0"/>${pleats}<rect x="22" y="20" width="128" height="104" fill="#ffb95e" fill-opacity="${wash}"/></g><rect x="22" y="${top + h - 4}" width="128" height="7" rx="3" fill="#8a6d4a"/>${top > 22 ? `<rect x="22" y="${top - 3}" width="128" height="5" rx="2" fill="#8a6d4a"/>` : ''}</g>
<rect x="22" y="20" width="128" height="104" rx="3" fill="none" stroke="#f6ead6" stroke-width="6"/><rect x="14" y="123" width="144" height="7" rx="2" fill="#f6ead6"/>`;
    return `<svg viewBox="0 0 358 172" width="100%" height="172" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="background:${esc(r.wall || '#4f5a5c')}"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k.sky[0]}"/><stop offset=".6" stop-color="${k.sky[1]}"/><stop offset="1" stop-color="${k.sky[2]}"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".95"/><stop offset=".35" stop-color="#ffc765" stop-opacity=".5"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient><clipPath id="wn"><rect x="22" y="20" width="128" height="104" rx="3"/></clipPath><clipPath id="sh"><rect x="22" y="${top}" width="128" height="${h}"/></clipPath></defs>
<rect width="358" height="172" fill="#fff6e2" fill-opacity="${day}"/><rect width="358" height="172" fill="#ffb95e" fill-opacity="${wash}"/><rect y="146" width="358" height="26" fill="#6d4a35"/><rect y="146" width="358" height="26" fill="#ffc46b" fill-opacity="${wash}"/><rect y="143" width="358" height="4" fill="#fff" fill-opacity=".22"/>${win}
<g transform="translate(18 0)"><path d="${f[0]}" fill="${f[1]}"/><path d="${f[2]}" fill="${f[3]}"/></g><ellipse cx="253" cy="48" rx="124" ry="112" fill="url(#gl)" opacity="${lit}"/><path d="M253 0 V26" stroke="#2a2320" stroke-width="2"/><path d="M237 41 a16 16 0 0 1 32 0Z" fill="${r.l > 0 ? '#fff3cf' : '#6b6258'}"/></svg>`.replace(/(id="|url\(#)(sk|gl|wn|sh)\b/g, `$1${id}$2`);
  }
  isOpen(k) { return !!this.openPanels[k]; }
  section(r, key, title, icon, color, status, buttons, fine, hint, busy = '', note = '') {
    const k = r.name + key, open = this.isOpen(k), hot = key === 'sh' ? '#ecdcc0' : C.lamp;
    const b = buttons.map(([label, i, hit, f]) => `<button class="sc" aria-pressed="${!!hit}" aria-label="${esc(r.name)} ${title.toLowerCase()}: ${label}" ${f ? this.on(f) : 'disabled'} style="${hit ? `background:${hot};color:#2a1c05` : ''}">${ic(i, 22)}${label.replace(' light', '')}</button>`).join('');
    return `<div class="sec"><div class="sh"><span style="color:${color}">${ic(icon, 19)}</span><b>${title}</b>${busy}<span>${status}</span></div><div class="btns">${b}<button class="tune" aria-expanded="${open}" aria-label="Adjust each ${esc(r.name)} ${key === 'sh' ? 'shade' : 'light'}" ${fine ? this.on(() => { this.openPanels[k] = !open; }) : 'disabled'} style="${open ? `background:${hot};color:#2a1c05` : ''}">${ic('TuneVariant', 24)}</button></div>${note}${open && fine ? `<div class="fine">${fine}</div>` : ''}${hint ? `<p class="note" style="padding:0">${esc(hint)}</p>` : ''}</div>`;
  }
  /** Sends shades to a position (or runs a scene) and tries once more if they do not answer or do not move. */
  async moveShades(room, items, { key, label, scene } = {}) {
    const jobs = this.jobs = this.jobs || {}, job = jobs[room] = { busy: true, failed: [], start: Date.now() };
    const late = () => jobs[room] !== job || Date.now() - job.start > 120000, wait = (ms) => new Promise((f) => setTimeout(f, ms)), send = (d, s, x) => this.hass.callService(d, s, x).then(() => true, () => false);
    const there = (i) => { const s = this.st(i.entity); return !s || GONE.includes(s.state) ? null : /ing$/.test(s.state) ? null : Math.abs((s.attributes.current_position ?? (s.state === 'open' ? 100 : 0)) - i.position) < 4; };
    // Settled somewhere else for a few seconds means it did not move.
    const settle = async (i) => { let off = 0; for (const end = Date.now() + 60000; Date.now() < end && !late(); await wait(1000)) { const t = there(i); if (t) return true; off = t === false ? off + 1 : 0; if (off > 4) return false; } return true; };
    const one = async (i) => {
      for (let n = 0; n < 2; n++) {
        if (n) { await wait(1500); if (late()) return true; }
        if (scene ? await send('scene', 'turn_on', { entity_id: scene }) : await send('cover', 'set_cover_position', { entity_id: i.entity, position: i.position }) && await settle(i)) return true;
      }
      return false;
    };
    this.queue();
    const list = scene ? [{ name: null }] : items, res = await Promise.all(list.map(one));
    if (jobs[room] !== job) return;
    const failed = list.filter((_, n) => !res[n]);
    if (!failed.length) delete jobs[room];
    else {
      delete this.held[key]; failed.forEach((i) => delete this.held[i.entity]);
      Object.assign(job, { busy: false, failed, there: () => !scene && failed.every((i) => there(i)), again: () => { if (key) this.hold(key, label, 90000); this.moveShades(room, scene ? items : failed, { key, label, scene }); } });
    }
    this.queue();
  }
  shades(r) {
    const { shades, sv, tv } = r, n = shades.length, live = shades.some((s) => this.up(s.entity)), sc = r.shade_scenes || {}, key = `scene:${r.name}`;
    const open = n && sv.every((v) => v < 4) && tv.every((v) => v < 4), closed = n && sv.every((v) => v > 96) && tv.every((v) => v < 4), held = this.now(key, null);
    const hit = held || (open ? 'Open' : closed ? 'Closed' : sc.top && n && sv.every((v, i) => v > 96 && tv[i] > 4) ? 'Top light' : sc.bottom && n && sv.every((v, i) => v > 4 && v < 96 && tv[i] < 4) ? 'Bottom light' : null);
    const run = (name, pos) => () => {
      this.hold(key, name, 90000);
      this.moveShades(r.name, shades.filter((s) => this.up(s.entity)).map((s) => ({ name: s.name, entity: s.entity, position: pos })), { key, label: name, scene: sc[name.toLowerCase().replace(' light', '')] });
    };
    const txt = (v) => (v < 4 ? 'Open' : v > 96 ? 'Closed' : `${v}%`);
    const status = !n ? 'Not connected' : !live ? 'Offline' : open ? 'Open' : closed ? 'Closed' : /light/.test(hit) ? hit : sv.every((v) => v === sv[0]) && !tv.some((v) => v > 3) ? `${sv[0]}% down` : 'Mixed';
    const g = `linear-gradient(${this.sky.sky[0]},${this.sky.sky[1]} 62%,${this.sky.hill} 63%)`;
    const fine = live && `<div class="wins">${shades.map((s, i) => { const h = Math.max(8, sv[i] - tv[i]); return `<div><div class="win" style="background:${g}" ${this.slider({ label: `${r.name} shade ${s.name}, percent down`, value: sv[i], tall: true, show: (v) => this.hold(s.entity, v, 90000), done: (v) => { delete this.held[key]; this.moveShades(r.name, [{ name: s.name, entity: s.entity, position: 100 - v }]); } })}><span style="position:absolute;left:0;right:0;top:${tv[i]}%;height:${h}%;background:repeating-linear-gradient(#ecdcc0 0 7px,#c9b592 7px 8px);border-bottom:7px solid #8a6d4a"></span></div>${esc(s.name)}<i>${this.up(s.entity) ? txt(sv[i]) : 'Offline'}</i></div>`; }).join('')}</div>`;
    const mid = [sc.top && ['Top light', 'ShadeTopLight', 0], sc.bottom && ['Bottom light', 'ShadeBottomLight', 50]].filter(Boolean);
    const b = [['Open', 'BlindsOpen', 100], ...(mid.length ? mid : [['Privacy', 'EyeOffOutline', 40]]), ['Closed', 'RollerShadeClosed', 0]].map(([l, i, p]) => [l, i, hit === l, live && (l !== 'Privacy' || sc.privacy || !Object.keys(sc).length) ? run(l, p) : null]);
    let job = this.jobs?.[r.name]; if (job && !job.busy && job.there()) { delete this.jobs[r.name]; job = null; }
    const who = job && !job.busy && (n === 1 ? 'The shade' : !job.failed[0].name || job.failed.length === n ? 'The shades' : job.failed.map((i) => (/^\d/.test(i.name) ? `Shade ${i.name}` : i.name)).join(', '));
    const note = who ? `<div role="status" style="display:flex;align-items:center;gap:8px;font-size:15px"><span style="flex:none;color:#ff9d8a">${ic('AlertCircleOutline', 20)}</span><span style="flex:1;min-width:0">${esc(who)} didn’t respond</span><button aria-label="Try the ${esc(r.name)} shades again" ${this.on(job.again)} style="flex:none;min-height:44px;padding:0 16px;border-radius:999px;background:${C.card2};font-weight:600">Try again</button></div>` : '';
    return this.section(r, 'sh', 'Shades', 'RollerShade', '#ecdcc0', status, b, fine, n ? '' : this.cfg.hints?.shades, job?.busy ? '<span class="spin" role="img" aria-label="Working"></span>' : '', note);
  }
  lights(r) {
    const { lights, lv } = r, n = lights.length, on = lv.filter((v) => v > 2).length;
    const set = (l, v) => (v < 1 ? this.call('light', 'turn_off', { entity_id: l.entity }) : this.call('light', 'turn_on', { entity_id: l.entity, brightness_pct: v }));
    const fine = n && lights.map((l, i) => this.bar(`${r.name} ${l.name} light, brightness`, lv[i] > 2 ? 'LightbulbOn' : 'LightbulbOutline', lv[i], lv[i] > 2 ? `${lv[i]}%` : 'Off', 'linear-gradient(90deg,#8a5a22,#c9822f)', { name: l.name, show: (v) => this.hold(l.entity, v), done: (v) => set(l, v) })).join('');
    const b = [['Bright', 'WhiteBalanceSunny'], ['Relax', 'Sofa'], ['Night', 'WeatherNight'], ['Off', 'LightbulbOutline']].map(([l, i]) => { const w = lights.map((_, j) => LIGHT_SCENES[l](j, n)); return [l, i, n && w.every((v, j) => Math.abs(v - lv[j]) < 3), n ? () => lights.forEach((x, j) => { this.hold(x.entity, w[j]); set(x, w[j]); }) : null]; });
    return this.section(r, 'li', 'Lights', 'LightbulbOn', C.lamp, !n ? 'Not connected' : !on ? 'Off' : on < n ? `${on} of ${n} on` : `${r.l}%`, b, fine, n ? '' : this.cfg.hints?.lights);
  }
  /** True while the room's player, or any one of its speakers, is playing. */
  playing(r) { return !!r.music && [r.music.player, ...(r.music.speakers || []).map((s) => s.entity)].some((e) => this.st(e)?.state === 'playing'); }
  music(r) {
    const m = r.music, p = m && this.st(m.player); if (!m) return '';
    const live = p && !GONE.includes(p.state), a = p?.attributes || {}, playing = p?.state === 'playing', on = live && ['playing', 'paused', 'buffering'].includes(p.state), k = `${r.name}mu`, open = this.isOpen(k);
    const vol = (id, name) => { const s = this.st(id), v = this.now(`v:${id}`, Math.round((s?.attributes.volume_level ?? 0) * 100)); return this.bar(`${name} volume`, 'VolumeHigh', v, !this.up(id) ? 'Offline' : v ? `${v}%` : 'Muted', 'linear-gradient(90deg,#8d3f5e,#d8637f)', { name, show: (x) => this.hold(`v:${id}`, x, 6000), done: (x) => this.call('media_player', 'volume_set', { entity_id: id, volume_level: x / 100 }) }); };
    const art = a.entity_picture_local || (a.entity_picture?.startsWith('/') ? a.entity_picture : ''), who = [a.media_artist, a.app_name && `from ${a.app_name}`].filter(Boolean).join(', ');
    const pic = art && on ? `<img src="${esc(art)}" alt="" width="60" height="60" style="border-radius:12px;object-fit:cover;flex:none">` : `<span style="flex:none;width:60px;height:60px;border-radius:12px;background:#ffffff1c;display:flex;align-items:center;justify-content:center">${ic('Speaker', 30)}</span>`;
    const press = (svc) => this.on(() => this.call('media_player', svc, { entity_id: m.player }));
    return `<div class="sec"><div class="sh"><span style="color:#ff9db2">${ic('MusicNote', 19)}</span><b>Music</b><span>${!live ? 'Offline' : playing ? `Playing on ${esc(a.friendly_name)}` : p.state === 'paused' ? 'Paused' : 'Nothing playing'}</span></div>
<div style="border-radius:18px;padding:12px;background:linear-gradient(120deg,#6b3350,#3a3550);display:flex;flex-direction:column;gap:10px"><div style="display:flex;align-items:center;gap:10px">${pic}<div style="flex:1;min-width:0"><div class="ell" style="font-weight:600;line-height:1.25;color:#fff">${on ? esc(a.media_title || 'Playing') : 'Nothing playing'}</div><div class="ell" style="font-size:14px;line-height:1.3;color:#e9d6e0">${on ? esc(who) : 'Start music from Spotify or any app'}</div></div>${on ? `<button aria-label="${playing ? 'Pause' : 'Play'}" ${press('media_play_pause')} style="flex:none;width:48px;height:48px;border-radius:50%;background:#fff;color:#4a2747;display:flex;align-items:center;justify-content:center">${ic(playing ? 'Pause' : 'Play', 28)}</button><button aria-label="Next song" ${press('media_next_track')} style="flex:none;width:44px;height:48px;color:#fff;display:flex;align-items:center;justify-content:center">${ic('SkipNext', 28)}</button>` : ''}</div>
<div class="btns"><div style="flex:1;min-width:0">${vol(m.player, 'Volume')}</div><button class="tune" aria-expanded="${open}" aria-label="Volume of each speaker" ${this.on(() => { this.openPanels[k] = !open; })} style="border-color:#ffffff38;${open ? 'background:#fff;color:#4a2747' : ''}">${ic('TuneVariant', 24)}</button></div>${open ? (m.speakers || []).map((s) => vol(s.entity, s.name)).join('') : ''}</div></div>`;
  }
  roomCard(cfg) {
    const r = this.room(cfg);
    return `<section class="card" aria-label="${esc(r.name)}">${this.scene(r)}<div style="padding:12px 14px 14px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center;gap:10px"><h3 style="flex:1;min-width:0;font-size:20px;line-height:1.2">${esc(r.name)}</h3>${this.heatChip(r)}</div>${this.heatPanel(r)}${this.doorRows(r.name)}${cfg.shades ? this.shades(r) : ''}${cfg.lights ? this.lights(r) : ''}${this.music(r)}</div></section>`;
  }

  // --- doors
  doorsOf(name) { return (this.cfg.doors || []).filter((d) => d.room === name); }
  tapSpace(b) { return !!b.laundry || !!b.links?.length || this.doorsOf(b.name).length > 0; }
  door(d) {
    const o = this.st(d.door), l = this.st(d.lock), k = d.lock ? (l && !GONE.includes(l.state) ? l.state : 'offline') : 'none';
    const [lt, lc, li] = { locked: ['Locked', C.ok, 'Lock'], unlocked: ['Unlocked', C.heat, 'LockOpenVariant'], locking: ['Locking', C.cool, 'Lock'], unlocking: ['Unlocking', C.cool, 'LockOpenVariant'], jammed: ['Jammed', C.heat, 'LockQuestion'], offline: ['Lock offline', C.sub, 'WifiOff'], none: d.noLock ? ['', C.sub, ''] : ['Lock not connected', C.sub, 'LockQuestion'] }[k] || [k, C.sub, 'LockQuestion'];
    const btn = k === 'locked' ? ['Unlock', C.card2, C.ink, () => this.ask(`Unlock ${d.name}?`, 'Anyone outside will be able to open it.', 'Unlock', () => this.call('lock', 'unlock', { entity_id: d.lock }))] : ['unlocked', 'jammed'].includes(k) ? ['Lock', C.heat, '#33160a', () => this.call('lock', 'lock', { entity_id: d.lock })] : null;
    return { open: o?.state === 'on', text: !o || GONE.includes(o.state) ? 'No sensor' : o.state === 'on' ? 'Open' : 'Closed', lt, lc, li, btn };
  }
  doorBtn(d, btn, style) { return btn ? `<button aria-label="${btn[0]} ${esc(d.name)}" ${this.on(btn[3])} style="min-height:44px;border-radius:14px;font-size:15px;font-weight:600;background:${btn[1]};color:${btn[2]};${style}">${btn[0]}</button>` : ''; }
  doorArt(d, open, w, h, style = '') {
    const c = esc(d.color || '#c4502f');
    const panel = d.garage ? [26, 45, 64, 83].map((y) => `<rect x="24" y="${y}" width="52" height="15" rx="2" fill="#fff" fill-opacity=".16"/>`).join('') : `<rect x="28" y="29" width="44" height="26" rx="2" fill="#f0b27c"/><rect x="28" y="62" width="44" height="34" rx="2" fill-opacity=".14"/><circle cx="72" cy="60" r="3" fill="#ffe0a0"/>`;
    const leaf = open ? (d.garage ? `<rect x="20" y="20" width="60" height="16" fill="${c}"/>` : `<path d="M20 20 L42 30 V112 L20 104Z" fill="${c}"/>`) : `<rect x="20" y="20" width="60" height="84" fill="${c}"/>${panel}`;
    return `<svg viewBox="13 13 74 99" preserveAspectRatio="none" width="${w}" height="${h}" aria-hidden="true" style="flex:none;${style}"><rect x="13" y="13" width="74" height="91" rx="3" fill="#f6ead6"/><rect x="20" y="20" width="60" height="84" fill="${this.day ? '#a9d8ee' : '#2c4a48'}"/>${leaf}</svg>`;
  }
  doorRows(name) {
    const D = this.doorsOf(name); if (!D.length) return '';
    return D.map((d) => { const s = this.door(d); return `<div style="display:flex;align-items:center;gap:12px">${this.doorArt(d, s.open, d.garage ? 52 : 36, 46)}<div style="flex:1;min-width:0;line-height:1.3"><div style="font-weight:600">${esc(d.name)} door</div><div style="font-size:14px;color:${C.sub};display:flex;align-items:center;gap:5px;flex-wrap:wrap"><span style="color:${s.open ? C.heat : C.sub}">${s.text}</span>${s.lt ? `<span aria-hidden="true">·</span><span style="display:flex;align-items:center;gap:3px;color:${s.lc}">${ic(s.li, 16)}${s.lt}</span>` : ''}</div></div>${this.doorBtn(d, s.btn, 'flex:none;padding:0 18px')}</div>`; }).join('');
  }
  /** Doors as seen in the house picture, standing on the floor. `at: left` puts one against the left wall. */
  houseDoors(name, space) {
    const D = this.doorsOf(name); if (!D.length) return '';
    const big = space && D.length === 1 ? 54 : 38, art = (L) => L.map((d) => { const s = this.door(d), w = d.garage ? big : space ? 22 : 26; return `<span style="flex:none;width:${w}px;height:40px;line-height:0;${s.open ? `filter:drop-shadow(0 0 5px ${C.heat})` : ''}">${this.doorArt(d, s.open, w, 42)}</span>`; }).join('');
    const box = (L, pos) => (L.length ? `<span style="position:absolute;bottom:23px;display:flex;gap:6px;${pos}">${art(L)}</span>` : '');
    return space ? box(D, 'left:0;right:0;justify-content:center') : box(D.filter((d) => d.at === 'left'), 'left:8px') + box(D.filter((d) => d.at === 'right'), 'right:10px') + box(D.filter((d) => !d.at), 'left:calc(50% - 8px)');
  }
  /** A small lock in the room's name bar: grey, and orange only when unlocked. */
  houseLocks(name) {
    return this.doorsOf(name).filter((d) => !d.noLock).map((d) => { const s = this.door(d), hot = s.lc === C.heat; return `<span style="flex:none;display:flex;color:${hot ? C.heat : '#8fa6a6'}">${ic(s.li === 'WifiOff' ? 'LockQuestion' : s.li, 13)}</span>`; }).join('');
  }
  doorNote(name) { return this.doorsOf(name).map((d) => { const s = this.door(d); return `, ${d.name} door ${s.text.toLowerCase()}${s.lt ? `, ${s.lt.toLowerCase()}` : ''}`; }).join(''); }
  spaceCard(b) {
    if (b.laundry) return this.laundryCard(b);
    const r = { ...b, heat: this.unit(b) }, D = this.doorsOf(b.name), n = D.length;
    const pic = D.map((d, i) => { const w = d.garage ? 180 : 70, h = 124; return `<div style="position:relative;width:${w}px;height:${h}px;margin-bottom:22px">${this.doorArt(d, this.door(d).open, w, h)}${d.garage && this.door(d).open ? `<span style="position:absolute;left:0;right:0;bottom:4px;display:flex;justify-content:center;color:#39474b">${ic('Car', 72)}</span>` : ''}</div>`; }).join('');
    return `<section class="card" aria-label="${esc(b.name)}"><div aria-hidden="true" style="height:172px;display:flex;align-items:flex-end;justify-content:center;gap:24px;background:linear-gradient(transparent 146px,#6d655c 146px),${this.day ? '#8fa9ad' : '#3a5157'}">${pic}</div><div style="padding:12px 14px 16px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center;gap:10px;min-height:44px"><h3 style="flex:1;min-width:0;font-size:20px;line-height:1.2">${esc(b.name)}</h3>${this.heatChip(r)}</div>${this.heatPanel(r)}${this.doorRows(b.name)}${(b.switches || []).map((s) => this.lightTile(s)).join('')}${(b.links || []).map((l) => `<button aria-label="${esc(l.name)}" ${this.on(() => this.leave(l.path))} style="display:flex;align-items:center;gap:12px;min-height:56px;padding:6px 12px;border-radius:18px;background:${C.card2};text-align:left">${orb(l.icon || 'Flash', C.lamp, 40)}<span style="flex:1;min-width:0;font-weight:600">${esc(l.name)}</span>${ic('ChevronRight', 22)}</button>`).join('')}</div></section>`;
  }

  // --- laundry: minutes left may be a number, h:mm, or the time it finishes
  machine(l) {
    const s = this.st(l.status), q = this.st(l.remaining), live = (l.status && this.up(l.status)) || (l.remaining && this.up(l.remaining));
    if (!l.status && !l.remaining) return { state: 'none', text: 'Not connected yet' };
    if (!live) return { state: 'gone', text: 'Offline' };
    let min = 0; const v = q && !GONE.includes(q.state) ? q.state : '';
    if (/^\d+(\.\d+)?$/.test(v)) min = Math.round(+v * ({ h: 60, s: 1 / 60 }[q.attributes.unit_of_measurement] || 1));
    else if (/^\d+:\d\d/.test(v)) { const [h, m] = v.split(':'); min = +h * 60 + +m; }
    else if (Date.parse(v)) min = Math.round((Date.parse(v) - Date.now()) / 60000);
    min = Math.max(0, min);
    const word = (s && !GONE.includes(s.state) ? s.state : '').replace(/_/g, ' '), idle = /^(off|power off|idle|standby|initial|sleep)?$/i.test(word) && !(min && !word), done = /^(end|done|complete|finished|running end|wrinkle care)/i.test(word), paused = /pause|error|rinse hold|frozen/i.test(word);
    if (/^end cooling/i.test(word)) return { state: 'run', text: min ? `${min} min left` : 'Cooling', phase: min ? 'Cooling' : '', min, total: this.minutes(l.total) };
    if (done) return { state: 'done', text: 'Done', phase: /wrinkle/i.test(word) ? 'Wrinkle care' : '' };
    if (/^reserved/i.test(word)) return { state: 'off', text: 'Starts later' };
    if (/^(firmware|fota|diagnosis)/i.test(word)) return { state: 'off', text: 'Updating' };
    if (paused) return { state: 'wait', text: word[0].toUpperCase() + word.slice(1), min };
    if (idle || (!word && !min)) return { state: 'off', text: 'Idle' };
    return { state: 'run', text: min ? `${min} min left` : word[0].toUpperCase() + word.slice(1), phase: min && word ? word[0].toUpperCase() + word.slice(1) : '', min, total: this.minutes(l.total) };
  }
  /** Whole cycle length from a sensor, in minutes, or 0 when unknown. */
  minutes(id) { const s = this.st(id), v = parseFloat(s?.state); return v > 0 ? v * ({ h: 60, s: 1 / 60 }[s.attributes.unit_of_measurement] || 1) : 0; }
  laundryCard(b) {
    const r = this.room(b), L = this.cfg.laundry || [], M = L.map((l) => this.machine(l)), cols = L.filter((l) => !l.under), n = cols.length || 1, kit = !!b.kitchenette, room = kit ? 212 : 326, w = Math.min(84, room / n - 8), x0 = kit ? 10 : (358 - (w + 8) * n + 8) / 2, stack = L.some((l) => l.under);
    const col = (m) => ({ run: C.cool, done: C.ok, wait: C.heat }[m.state] || '#7f9698');
    // a machine with `under` is drawn small beneath the one it names; `storage` draws a drawer there instead
    const front = (x, y, h, m) => { const cx = x + w / 2, q = Math.min(24, w / 2 - 9, (h - 22) / 2); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#f6ead6"/><rect x="${x + 7}" y="${y + 6}" width="${w - 14}" height="6" rx="3" fill="${col(m)}"/><circle cx="${cx}" cy="${y + 15 + (h - 18) / 2}" r="${q}" fill="#39474b"/><circle cx="${cx}" cy="${y + 15 + (h - 18) / 2}" r="${q - 6}" fill="${col(m)}" fill-opacity=".55"/>`; };
    const pic = cols.map((l, i) => {
      const x = x0 + i * (w + 8), m = this.machine(l), c = col(m), cx = x + w / 2, u = L.find((o) => o.under === l.name);
      if (/styler|closet|steam/i.test(l.name)) return `<rect x="${x}" y="28" width="${w}" height="120" rx="6" fill="#39474b"/><rect x="${x + 6}" y="36" width="${w - 12}" height="102" rx="3" fill="${c}" fill-opacity=".28"/><path d="M${cx} 52 q6 0 4 6 l-4 4 l18 14 h-36 l18 -14" fill="none" stroke="#f6ead6" stroke-width="2.5"/>`;
      const low = u ? `<rect x="${x}" y="116" width="${w}" height="32" rx="4" fill="#f6ead6"/><rect x="${x + 7}" y="121" width="${w - 14}" height="4" rx="2" fill="${col(this.machine(u))}"/><rect x="${x + 16}" y="129" width="${w - 32}" height="13" rx="6.5" fill="#39474b"/><rect x="${x + 19}" y="132" width="${w - 38}" height="7" rx="3.5" fill="${col(this.machine(u))}" fill-opacity=".55"/>` : l.storage ? `<rect x="${x}" y="116" width="${w}" height="32" rx="4" fill="#e6d8c0"/><rect x="${cx - 13}" y="123" width="26" height="4" rx="2" fill="#a08c6c"/>` : '';
      return stack ? front(x, 34, 80, m) + low : front(x, 66, 82, m);
    }).join('');
    const lit = Math.min(1, r.l / 70), lamp = (x) => `<ellipse cx="${x}" cy="46" rx="110" ry="100" fill="url(#lg)" opacity="${lit}"/><rect x="${x - 1}" width="2" height="26" fill="#2a2320"/><path d="M${x - 13} 38 a13 13 0 0 1 26 0Z" fill="${r.l ? '#fff3cf' : '#6b6258'}"/>`;
    const glow = b.lights ? `<defs><radialGradient id="lg"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".9"/><stop offset=".4" stop-color="#ffc765" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs><rect width="358" height="172" fill="#ffb95e" fill-opacity="${r.l / 100 * 0.3}"/>${lamp(kit ? 258 : 339)}` : '';
    const kitchen = kit ? `<path d="M222 76 H296" stroke="#8a6d4a" stroke-width="4"/><path d="M228 63 h10 v11 h-10Z M242 63 h10 v11 h-10Z" fill="#f6ead6"/><path d="M238 66 h3 v5 h-3 M252 66 h3 v5 h-3" fill="none" stroke="#f6ead6" stroke-width="1.5"/><path d="M274 66 h14 l-2 8 h-10Z" fill="#d9744f"/><path d="M281 66 q-9 -4 -8 -12 q8 2 8 12 q0 -10 8 -13 q1 9 -8 13Z" fill="#5f9a62"/><rect x="218" y="107" width="84" height="41" fill="#4d7d85"/><rect x="220" y="109" width="39" height="37" rx="2" fill="#cfd8d6"/><rect x="224" y="112" width="31" height="4" rx="2" fill="#39474b"/><rect x="226" y="121" width="27" height="3" rx="1.5" fill="#7f9698"/><path d="M281 109 V146" stroke="#39626a" stroke-width="1.5"/><path d="M277 122 v8 M285 122 v8" stroke="#f6ead6" stroke-width="2" stroke-linecap="round"/><rect x="215" y="101" width="90" height="6" rx="1.5" fill="#f6ead6"/><path d="M267 101 h28 v2 h-28Z" fill="#7f9698"/><path d="M286 101 V88 q0 -5 -5 -5 q-5 0 -5 5 v3" fill="none" stroke="#39474b" stroke-width="3" stroke-linecap="round"/><rect x="308" y="46" width="42" height="102" rx="4" fill="#e4e9e6"/><path d="M308 82 H350" stroke="#9fb0ae" stroke-width="2"/><path d="M314 64 v11 M314 90 v20" stroke="#7f9698" stroke-width="3" stroke-linecap="round"/>` : '';
    const running = M.filter((m) => m.state === 'run').length, done = M.filter((m) => m.state === 'done').length, off = M.every((m) => m.state === 'none');
    const tile = (l, m) => { const p = m.state === 'run' && m.min ? clamp(100 - m.min / (m.total || l.typical || 90) * 100, 6, 96) : m.state === 'done' ? 100 : 0, c = col(m); return `<div style="display:flex;align-items:center;gap:10px;min-width:0"><span style="flex:none;width:54px;height:54px;border-radius:50%;background:conic-gradient(${c} ${p}%,${C.card2} 0);display:flex;align-items:center;justify-content:center"><span style="width:44px;height:44px;border-radius:50%;background:${C.card};color:${c};display:flex;align-items:center;justify-content:center">${ic(l.icon || 'WashingMachine', 24)}</span></span><span style="min-width:0;line-height:1.25"><span style="display:block;font-size:14px;color:${C.sub}">${esc(l.name)}</span><span style="display:block;font-weight:600">${esc(m.text)}</span>${m.phase ? `<span style="display:block;font-size:13px;color:${C.sub}">${esc(m.phase)}</span>` : ''}</span></div>`; };
    return `<section class="card" aria-label="${esc(b.name)}"><svg viewBox="0 0 358 172" width="100%" height="172" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="background:${this.day ? '#8fb3b5' : '#37565c'}"><rect y="146" width="358" height="26" fill="#6d4a35"/><rect y="143" width="358" height="4" fill="#fff" fill-opacity=".22"/>${glow}${pic}${kitchen}</svg><div style="padding:12px 14px 16px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center;gap:10px"><h3 style="flex:1;min-width:0;font-size:20px;line-height:1.2">${esc(b.name)}</h3>${this.heatChip(r)}</div>${this.heatPanel(r)}${this.doorRows(b.name)}<div class="sec" style="gap:12px"><div class="sh"><span style="color:${C.cool}">${ic('WashingMachine', 19)}</span><b>Machines</b><span>${off ? 'Not connected' : [running && `${running} running`, done && `${done} done`].filter(Boolean).join(', ') || 'All idle'}</span></div><div class="g2" style="gap:14px 10px">${L.map((l, i) => tile(l, M[i])).join('')}</div>${off && this.cfg.hints?.laundry ? `<p class="note" style="padding:0">${esc(this.cfg.hints.laundry)}</p>` : ''}</div>${b.lights ? this.lights(r) : ''}</div></section>`;
  }

  // --- Now
  /** The house picture sums a room up: shades open, closed or half (anything between); lights on if any is on. */
  summary(r) {
    const up = r.shades.map((s, i) => [r.sv[i], r.tv[i], this.up(s.entity)]).filter((x) => x[2]);
    const shade = !up.length ? 'unknown' : up.every(([s, top]) => Math.abs(s - top) <= 3 || s <= 3) ? 'open' : up.every(([s, top]) => s >= 97 && top <= 3) ? 'closed' : 'half';
    return { shade, lit: r.lv.some((v) => v > 0) };
  }
  /** Time left on the machine that finishes first, and how many others are running. */
  laundryNext() {
    const run = (this.cfg.laundry || []).map((l) => ({ l, m: this.machine(l) })).filter((x) => x.m.state === 'run').sort((a, b) => (a.m.min || 1e9) - (b.m.min || 1e9));
    return run.length ? { icon: run[0].l.icon || 'WashingMachine', name: run[0].l.name, min: run[0].m.min, more: run.length - 1 } : null;
  }
  /** Solar panels on the roof: lit while they generate anything, and a tap opens the energy page. */
  solarArt() {
    const P = this.cfg.solar; if (!P) return '';
    const on = parseFloat(this.st(P.entity)?.state) > 0;
    const panel = (x) => `<path d="M${x + 5} 2 H${x + 31} L${x + 26} 19 H${x}Z" fill="${on ? '#2f6fb0' : '#26414f'}" stroke="${on ? '#ffd27a' : '#54707a'}" stroke-width="1.5"/><path d="M${x + 14} 2 L${x + 9} 19 M${x + 22} 2 L${x + 17} 19 M${x + 2.5} 10.5 H${x + 28.5}" stroke="${on ? '#a9d4f5' : '#456069'}" stroke-width="1"/>`;
    return `<button aria-label="Solar panels, ${on ? 'generating' : 'not generating'}. Open energy" ${this.on(() => this.leave(P.path || '/energy'))} style="position:absolute;left:12px;bottom:-4px;width:152px;height:46px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:4px"><svg viewBox="0 0 132 24" width="132" height="24" aria-hidden="true" style="${on ? 'filter:drop-shadow(0 0 5px #ffc765)' : ''}">${[0, 33, 66, 99].map(panel).join('')}<path d="M8 19 V24 M41 19 V24 M74 19 V24 M107 19 V24 M124 19 V24" stroke="#2a2320" stroke-width="2"/></svg></button>`;
  }
  house() {
    const F = this.cfg.floors || [], sel = this.sel || this.cfg.rooms.find((r) => r.music)?.name || this.cfg.rooms[0].name; this.sel = sel;
    const cell = (x) => {
      const r = this.room(x), h = r.heat, on = sel === r.name, sum = this.summary(r), bulb = sum.lit ? '#fff3cf' : '#6b6258', lampAt = this.doorsOf(r.name).some((d) => d.at === 'right') ? '44%' : '16%', cover = { open: 8, half: 50, closed: 100, unknown: 0 }[sum.shade];
      const g = this.day ? 'linear-gradient(#5fb0de,#e6f4ee)' : 'linear-gradient(#3a7480,#f0ab7a)';
      return `<button aria-pressed="${on}" aria-label="${esc(r.name + (sum.shade === 'unknown' ? '' : `, shades ${sum.shade}`) + (r.lights.length ? `, lights ${sum.lit ? 'on' : 'off'}` : '') + (this.playing(r) ? ', music playing' : '') + (h?.lost ? ', temperature sensor not reporting' : '') + this.doorNote(r.name))}" ${this.on(() => { this.sel = r.name; })} style="position:relative;flex:${r.w || 100} 1 0;min-width:0;height:78px;overflow:hidden;background:${esc(r.wall || '#4f5a5c')};box-shadow:${on ? 'inset 0 0 0 3px #fff' : 'none'}">${this.day ? `<span style="position:absolute;inset:0;background:#fff6e2;opacity:${0.12 + (100 - cover) / 100 * 0.3}"></span>` : ''}<span style="position:absolute;inset:0;background:radial-gradient(circle at 74% 18%,#ffe6a6,#ffb648 45%,#f0913a 100%);opacity:${sum.lit ? 0.75 : 0}"></span>${r.noWindow ? '' : `<span style="position:absolute;left:${this.doorsOf(r.name).some((d) => d.at === 'left') ? '44px' : '12%'};top:12px;width:32px;height:30px;border:2px solid #f6ead6;border-radius:2px;background:${g};overflow:hidden;opacity:${sum.shade === 'unknown' ? 0.4 : 1}">${cover ? `<span style="position:absolute;left:0;right:0;top:0;height:${cover}%;background:#ecdcc0;border-bottom:2px solid #8a6d4a"></span>` : ''}</span>`}<span style="position:absolute;right:${lampAt};top:0;width:2px;height:12px;background:#2a2320"></span><span style="position:absolute;right:calc(${lampAt} - 7px);top:11px;width:16px;height:9px;border-radius:9px 9px 2px 2px;background:${bulb}"></span>${r.picture === 'stairs' ? '<svg viewBox="0 0 60 34" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;left:0;bottom:0;width:100%;height:54px"><path d="M0 34 V28 H12 V22 H24 V16 H36 V10 H48 V4 H60 V34Z" fill="#a9805a"/><path d="M0 28 H12 M12 22 H24 M24 16 H36 M36 10 H48 M48 4 H60" stroke="#e0bd93" stroke-width="1.5"/></svg>' : ''}${this.houseDoors(r.name)}<span style="position:absolute;left:0;right:0;bottom:0;padding:3px 6px 4px;display:flex;align-items:center;justify-content:space-between;gap:2px;font-size:13px;font-weight:600;line-height:1.2;color:#fff;background:#0b1c1fb8"><span class="ell" style="flex:1;min-width:0;text-align:left">${esc(r.short || r.name)}</span>${this.playing(r) ? `<span style="flex:none;display:flex;color:#f49ab8">${ic('MusicNote', 14)}</span>` : ''}${this.houseLocks(r.name)}${this.houseHeat(h)}</span></button>`;
    };
    const blank = (b) => {
      const tap = this.tapSpace(b), art = this.houseDoors(b.name, true), on = tap && sel === b.name, wash = b.laundry && this.laundryNext(), busy = !!wash, tag = tap ? 'button' : 'div';
      return `<${tag} ${tap ? `aria-pressed="${on}" aria-label="${esc(b.name + (wash ? `, ${wash.name} ${wash.min ? `${wash.min} minutes left` : 'running'}${wash.more ? `, ${wash.more} more running` : ''}` : '') + this.doorNote(b.name))}" ${this.on(() => { this.sel = b.name; })}` : ''} style="position:relative;flex:${b.w || 60} 1 0;min-width:0;height:78px;background:${this.day ? '#56747a' : '#24383c'};color:${busy ? C.cool : this.day ? '#e4eeec' : '#8fa6a6'};display:flex;align-items:center;justify-content:center;padding-bottom:20px;box-shadow:${on ? 'inset 0 0 0 3px #fff' : 'none'}">${art || (wash ? `<span style="display:flex;flex-direction:column;align-items:center;gap:1px;line-height:1.1"><span style="display:flex;align-items:center;gap:3px">${ic(wash.icon, 22)}${wash.more ? `<span style="padding:2px 5px;border-radius:99px;font-size:12px;font-weight:700;line-height:1.2;background:${C.cool};color:#0c2a35">+${wash.more}</span>` : ''}</span><span style="font-size:14px;font-weight:700;color:#fff;white-space:nowrap">${wash.min ? `${wash.min} min` : 'On'}</span></span>` : ic(b.icon, 24))}<span style="position:absolute;left:0;right:0;bottom:0;padding:3px 4px 4px;display:flex;align-items:center;justify-content:center;gap:4px;font-size:13px;font-weight:500;line-height:1.2;color:${C.ink};background:#0b1c1fb8"><span class="ell">${esc(b.name)}</span>${this.houseLocks(b.name)}${this.houseHeat(this.unit(b))}</span></${tag}>`;
    };
    const fl = (i) => `<div style="display:flex;gap:4px;flex:1;min-width:0">${this.cfg.rooms.filter((r) => r.floor === i && !r.hideInHouse).map(cell).join('')}${(this.cfg.blanks || []).filter((b) => b.floor === i).map(blank).join('')}</div>`;
    const last = F.length - 1, solar = this.solarArt();
    return `<div style="position:relative;padding:22px 18px 0"><svg viewBox="0 0 390 120" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;left:0;right:0;bottom:92px;width:100%;height:120px"><path d="M0 70 Q60 20 120 54 T250 40 T390 60 V120 H0Z" fill="${this.sky.ridge}" fill-opacity=".55"/><path d="M0 120 L0 60 L10 34 L20 60 L28 120Z M366 120 L372 52 L382 22 L390 50 V120Z" fill="${this.day ? '#3f7a52' : '#1c3a3b'}"/></svg><div style="position:relative;height:24px;margin:0 -18px"><div style="position:absolute;right:60px;bottom:0;width:112px;height:16px;border:2px solid #f6ead6;border-bottom:0;background:repeating-linear-gradient(90deg,transparent 0 10px,#f6ead6 10px 12px)"></div>${solar}</div><div style="position:relative;height:9px;margin:0 -6px;border-radius:3px 3px 0 0;background:#f6ead6"></div><div style="position:relative;background:#f6ead6;padding:0 4px 4px;display:flex;flex-direction:column;gap:4px">${F.slice(0, last).map((_, i) => fl(i)).join('')}</div><div style="position:relative;background:#4b3527;margin:0 -18px;padding:0 18px 12px;border-top:6px solid #55704a"><div style="background:#cdbfa8;padding:4px;display:flex">${fl(last)}</div></div></div>`;
  }
  alarm() { const s = this.st(this.cfg.alarm)?.state; return { s, off: s === 'disarmed', gone: GONE.includes(s), text: { disarmed: 'Alarm off', armed_home: 'Alarm on, home', armed_away: 'Alarm on, away', armed_night: 'Alarm on, night', arming: 'Alarm is arming', pending: 'Alarm: enter now', triggered: 'ALARM' }[s] || 'Alarm offline' }; }
  lowBatteries() { return (this.cfg.batteries || []).map((b) => ({ ...b, v: parseFloat(this.st(b.entity)?.state) })).filter((b) => !isNaN(b.v) && b.v >= 0 && b.v <= (this.cfg.lowBattery ?? 15)).sort((a, b) => a.v - b.v); }
  /** The day before a pickup. The sensors list their pickup dates as attributes (Waste Collection Schedule). */
  trash() {
    const c = this.cfg.trash; if (!c) return '';
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, due = (id) => !!this.st(id)?.attributes[key];
    const bin = due(c.garbage), blue = due(c.recycling); if (!bin && !blue) return '';
    return `<div class="pill" role="note" style="background:#12282cf2;color:${blue ? C.cool : C.ink}">${ic(blue ? 'Recycle' : 'TrashCan', 20)}<span>${bin && blue ? 'Trash and recycling' : blue ? 'Recycling' : 'Trash'} tomorrow</span></div>`;
  }
  pills() {
    const P = [], add = (i, t, c, f) => P.push(`<button class="pill" style="background:#12282cf2;color:${c}" ${this.on(f)}>${ic(i, 20)}<span>${esc(t)}</span></button>`);
    const a = this.alarm(), show = (n) => () => { if (n) this.sel = n; else this.go('security'); }, laundry = (this.cfg.blanks || []).find((b) => b.laundry)?.name;
    if (!a.off && !a.gone) { const hot = ['triggered', 'pending'].includes(a.s); add(hot ? 'Bell' : a.s === 'armed_away' ? 'ShieldLock' : 'ShieldHome', a.text, hot ? C.heat : C.ok, show()); }
    for (const l of this.cfg.laundry || []) { const m = this.machine(l); if (m.state === 'run') add(l.icon || 'WashingMachine', m.min ? `${l.name} ${m.min} min` : `${l.name} running`, C.cool, show(laundry)); }
    const trash = this.trash(); if (trash) P.push(trash);
    return P.length ? `<div class="pills" style="padding:10px 16px 0">${P.join('')}</div>` : '';
  }
  dogs() {
    const d = this.cfg.dogs; if (!d) return '';
    const run = this.st(d.script), going = run?.state === 'on', a = this.alarm(), door = this.st(d.door)?.state === 'on';
    if (!going && !String(a.s).startsWith('armed')) return '';
    let t = 'Dogs need out?', b = 'Pauses the alarm until the front door closes.', btn = ['Let dogs out', () => this.ask('Pause the alarm?', 'It turns back on by itself after the front door closes, or after 5 minutes if nobody opens it.', 'Pause alarm', () => this.call('script', 'turn_on', { entity_id: d.script }))];
    if (going) { t = door ? 'Dogs are out' : 'Alarm is off'; b = door ? 'The alarm turns on when the door closes.' : 'Waiting for the front door.'; btn = ['Turn alarm on now', () => { this.call('script', 'turn_off', { entity_id: d.script }).then(() => this.call('alarm_control_panel', 'alarm_arm_home', { entity_id: this.cfg.alarm })); }]; }
    else if (!run || GONE.includes(run.state)) { b = 'Not set up yet.'; btn = null; }
    return `<section class="card" style="background:linear-gradient(120deg,#2b6a6b,#1f4f58);display:flex;align-items:stretch"><svg viewBox="0 0 116 150" width="116" height="150" aria-hidden="true" style="align-self:flex-end"><rect y="128" width="116" height="22" fill="#173a40"/><rect x="42" y="18" width="62" height="112" rx="3" fill="#f6ead6"/><rect x="48" y="24" width="50" height="106" fill="${this.day ? '#a9d8ee' : '#f3b47c'}"/><path d="M48 104 Q72 92 98 106 V130 H48Z" fill="#55704a"/><path d="${door ? 'M48 24 L62 34 V140 L48 130Z' : 'M48 24 H98 V130 H48Z'}" fill="#c4502f"/><circle cx="${door ? 58 : 90}" cy="82" r="3" fill="#ffe0a0"/><g transform="translate(${door ? 62 : 0} 94) scale(1.75)"><path d="${ICON.DogSide}" fill="${door ? '#3b2a1e' : '#fdf6ea'}"/></g></svg><div style="flex:1;min-width:0;padding:16px 16px 16px 10px;display:flex;flex-direction:column;justify-content:center;gap:10px"><div aria-live="polite"><h2 style="font-size:21px;line-height:1.15">${t}</h2><div style="font-size:15px;line-height:1.35;margin-top:3px;color:#dcebe8">${b}</div></div>${btn ? `<button class="big" ${this.on(btn[1])}>${btn[0]}</button>` : ''}</div></section>`;
  }
  view_now() {
    const w = this.st(this.cfg.weather), h = new Date().getHours(), low = this.lowBatteries().length, lost = this.lostSensors().length;
    const live = (this.cfg.cameras || []).filter((c) => this.camOn(c)).length;
    const tile = (i, c, a, b, f) => `<button class="card" style="flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;padding:14px 12px;text-align:left;border-radius:22px" ${this.on(f)}>${orb(i, c, 46)}<span style="font-weight:600;line-height:1.2">${esc(a)}</span><span style="font-size:13px;color:${C.sub};line-height:1.25">${esc(b)}</span></button>`;
    const card = () => { const b = (this.cfg.blanks || []).find((x) => this.tapSpace(x) && x.name === this.sel); return b ? this.spaceCard(b) : this.roomCard(this.cfg.rooms.find((r) => r.name === this.sel) || this.cfg.rooms[0]); };
    const hero = `<div style="background:${this.sky.hero}"><div class="top wrap">${this.nav()}<div style="padding:18px 20px 0;display:flex;justify-content:space-between;align-items:flex-end;color:${this.sky.heroInk}"><div><h1 style="font-size:32px;line-height:1.05">Good ${h < 4 ? 'night' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'}</h1></div>${w ? `<div style="display:flex;align-items:center;gap:6px;font-size:24px;font-weight:600">${ic(WEATHER(w.state, this.day), 28)}${Math.round(w.attributes.temperature)}°</div>` : ''}</div>${this.pills()}${this.house()}</div></div>`;
    return `${hero}<div class="wrap"><main>${card()}${this.dogs()}<div style="display:flex;gap:8px">${tile('Cctv', C.cool, 'Cameras', `${live} online`, () => this.go('cameras'))}${(this.cfg.links || []).map((l) => tile(l.icon || 'Flash', C.lamp, l.name, l.note || '', () => this.leave(l.path))).join('')}${tile('Wrench', C.heat, 'Upkeep', lost ? `${lost} sensor${lost > 1 ? 's' : ''} silent` : low ? `${low} to charge` : 'All good', () => this.go('upkeep'))}</div></main></div>`;
  }

  // --- Rooms
  /** A light outside the room cards: one dimmer bar for all its entities, or an on/off row for a switch. */
  lightTile(t) {
    const ids = (t.entities || [t.entity]).filter((e) => this.st(e)), live = ids.filter((e) => this.up(e)), k = `tile:${ids.join()}`; if (!ids.length) return '';
    const on = live.filter((e) => this.st(e).state === 'on');
    if (ids[0].startsWith('switch.')) {
      const lit = this.now(k, on.length > 0);
      return `<button aria-pressed="${lit}" aria-label="${esc(t.name)}" ${live.length ? this.on(() => { this.hold(k, !lit); this.call('switch', lit ? 'turn_off' : 'turn_on', { entity_id: live }); }) : 'disabled'} style="display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:6px 14px 6px 12px;border-radius:18px;background:${C.card2};text-align:left">${orb(lit ? 'LightbulbOn' : 'LightbulbOutline', lit ? C.lamp : C.sub, 40)}<b style="flex:1;min-width:0;font-weight:600">${esc(t.name)}</b><span style="color:${lit ? C.lamp : C.sub}">${!live.length ? 'Offline' : lit ? 'On' : 'Off'}</span></button>`;
    }
    const v = this.now(k, on.length ? Math.max(1, Math.round(avg(on.map((e) => (this.st(e).attributes.brightness ?? 255) / 2.55)))) : 0);
    return this.bar(`${t.name} lights`, v ? 'LightbulbOn' : 'LightbulbOutline', v, !live.length ? 'Offline' : v ? `${v}%` : 'Off', 'linear-gradient(90deg,#8a5a22,#c9822f)', { name: t.name, show: (x) => this.hold(k, x), done: (x) => this.call('light', x ? 'turn_on' : 'turn_off', x ? { entity_id: ids, brightness_pct: x } : { entity_id: ids }) });
  }
  view_rooms() {
    const F = this.cfg.floors || [], cur = this.floor ?? this.cfg.rooms.find((r) => r.music)?.floor ?? 0;
    const extra = (this.cfg.lightTiles || []).filter((t) => t.floor === cur).map((t) => this.lightTile(t)).filter(Boolean);
    const wash = (this.cfg.blanks || []).filter((b) => this.tapSpace(b) && b.floor === cur);
    return `<div class="wrap multi">${this.head('Rooms', 'Tap a scene, or the sliders button to fine-tune')}<main><div class="seg" role="group" aria-label="Floor">${F.map((f, i) => `<button aria-pressed="${i === cur}" ${this.on(() => { this.floor = i; })}>${esc(f)}</button>`).join('')}</div><div class="cols">${this.cfg.rooms.filter((r) => r.floor === cur).map((r) => this.roomCard(r)).join('')}${wash.map((b) => this.spaceCard(b)).join('')}</div>${extra.length ? this.h2('More lights') + extra.join('') : ''}</main></div>`;
  }

  // --- Climate
  view_climate() {
    const w = this.st(this.cfg.weather), pos = (v) => clamp((v - 60) / 20 * 100, 2, 98);
    const groups = (this.cfg.climate || []).map((g) => {
      const s = this.st(g.entity); if (!s || GONE.includes(s.state)) return `<section class="card pad">${this.row('WifiOff', C.sub, g.name, 'This group is offline')}</section>`;
      const a = s.attributes, auto = a.automation, id = g.entity, mode = s.state, live = ['heat', 'cool'].includes(mode), svc = (n, d) => this.call('mini_split_climate_groups', n, { entity_id: id, ...d });
      const bg = mode === 'heat' ? 'linear-gradient(115deg,#ff9a5a,#ee5f3c)' : mode === 'cool' ? 'linear-gradient(115deg,#8fdcf5,#4a9fd8)' : '#34545b', fg = live ? '#26120a' : C.ink;
      const lk = `lock:${id}`, lock = this.now(lk, a.mode_lock || 'none').replace('none', ''), setLock = (m) => { this.hold(lk, m, 15000); svc('set_mode_lock', { mode: m }); };
      const names = g.names || {}, nm = (m) => names[m.id] || m.name, lead = a.members.find((m) => m.id === a.driving_member);
      const why = a.standby ? 'Not in charge yet. Units run as you set them.' : auto ? (lead ? `${nm(lead)} leads: ${mode === 'cool' ? 'cooling' : 'heating'}` : a.members.some((m) => m.is_on) ? 'Finishing a run' : a.mode_lock ? 'No room needs it now' : 'Every room is at its target') : live ? `Set to ${mode} by hand` : 'Off';
      const first = (what, run) => (a.standby ? this.ask(`Let ${g.name} take control?`, `${what} The group will start running these heat pumps. Old automations for these rooms should be off first.`, 'Take control', run) : run());
      const rooms = a.members.map((m, i) => {
        const u = this.st(m.climate_entity), h = this.member(s, m, u), sc = this.heatColor(h), x = pos(h.now ?? h.target), y = pos(h.target), top = auto && m.id === a.driving_member;
        const badge = `flex:none;width:36px;height:44px;display:flex;align-items:center;justify-content:center`, dot = `width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;background:${top || (!auto && h.on) ? C.ink : C.card2};color:${top || (!auto && h.on) ? '#182c30' : C.ink}`;
        const left = !auto && !a.standby && m.is_available ? `<button style="${badge}" aria-label="Turn ${esc(nm(m))} ${h.on ? 'off' : 'on'}" ${this.on(() => svc('set_member_power', { member_id: m.id, on: !h.on }))}><span style="${dot}">${ic('Power', 18)}</span></button>` : `<span style="${badge}"><span style="${dot}">${m.priority ?? i + 1}</span></span>`;
        return `<div style="padding:12px 0 4px;${i ? `border-top:1px solid ${C.line}` : ''}"><div style="display:flex;align-items:center;gap:8px">${left}<button aria-label="${esc(nm(m))}, ${h.text}, temperature history" ${this.on(() => this.history(h))} style="flex:1;min-width:0;min-height:44px;text-align:left"><span style="display:block;font-size:17px;font-weight:600;line-height:1.2">${esc(nm(m))}</span><span style="display:block;font-size:14px;line-height:1.3;color:${sc}">${h.text}</span></button>${this.stepper(nm(m), h)}</div>${this.lostNote(h, 'margin:6px 4px 2px 44px;')}
<button tabindex="-1" aria-hidden="true" class="hist" ${this.on(() => this.history(h))} style="display:block;width:calc(100% - 48px);margin:0 4px 0 44px;padding:10px 0 8px"><span style="display:block;position:relative;height:26px"><span style="position:absolute;left:0;right:0;top:3px;height:8px;border-radius:9px;background:linear-gradient(90deg,#5fb8e8,#9bdca0 45%,#ffcb6b 65%,#ff7a45);opacity:.38"></span><span style="position:absolute;top:3px;height:8px;border-radius:9px;left:${Math.min(x, y)}%;width:${Math.abs(x - y)}%;background:${h.state === 'run' ? sc : h.state === 'wait' ? `repeating-linear-gradient(90deg,${sc} 0 5px,transparent 5px 9px)` : 'transparent'}"></span>${h.now != null ? `<span style="position:absolute;top:-1px;left:${x}%;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:#fff;box-shadow:0 1px 4px #0009"></span><span style="position:absolute;top:16px;left:${x}%;transform:translateX(-50%);font-size:13px;line-height:1;color:${C.sub}">${Math.round(h.now)}°</span>` : ''}<span style="position:absolute;top:0;left:${y}%;width:4px;height:14px;margin-left:-2px;border-radius:2px;background:${C.lamp}"></span></span></button></div>`;
      }).join('');
      return `<section class="card" aria-label="${esc(g.name)}"><div style="position:relative;padding:14px 14px 12px 16px;background:${bg};color:${fg};overflow:hidden"><svg viewBox="0 0 358 92" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;inset:0"><path d="M0 70 C60 44 110 92 180 66 S300 44 358 66 V92 H0Z" fill="#fff" fill-opacity=".13"/><path d="M0 82 C70 60 120 98 200 78 S310 66 358 82 V92 H0Z" fill="#fff" fill-opacity=".16"/></svg><div style="position:relative"><h2 style="font-size:20px;line-height:1.15">${esc(g.name)}</h2><div style="font-size:15px;line-height:1.3">${esc(why)}</div></div><div style="position:relative;display:flex;align-items:center;gap:8px;margin-top:4px"><button aria-pressed="${!!auto}" aria-label="${esc(g.name)} automatic" ${this.on(() => first('Automatic picks heat or cool from the highest priority room that needs it.', () => svc('set_automation', { enabled: !auto })))} style="display:flex;align-items:center;gap:7px;font-size:14px;font-weight:600;min-height:44px;padding:0 4px 0 0;margin-right:auto">Auto<span style="position:relative;width:42px;height:25px;border-radius:99px;background:${auto ? '#26120a' : '#00000055'}"><span style="position:absolute;top:3px;left:${auto ? 20 : 3}px;width:19px;height:19px;border-radius:50%;background:#fff"></span></span></button>${auto && live && 'mode_lock' in a ? `<button aria-pressed="${!!lock}" aria-label="${lock ? `${esc(g.name)} locked to ${lock}, unlock` : `Lock ${esc(g.name)} to ${mode}`}" ${this.on(() => setLock(lock ? 'none' : mode))} style="flex:none;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;${lock ? 'background:#26120a;color:#fff' : 'background:#0000002e'}">${ic(lock ? 'Lock' : 'LockOpenVariant', 20)}</button>` : ''}<div role="group" aria-label="Group mode" style="display:flex;padding:3px;border-radius:99px;background:#0000002e">${[['cool', 'Snowflake', '#1d73ad'], ['heat', 'Fire', '#d4491f']].map(([m, i, c]) => `<button aria-label="${m === 'heat' ? 'Heat' : 'Cool'}" aria-pressed="${mode === m}" ${this.on(() => (lock && auto ? setLock(m) : first(`This sets the whole group to ${m}.`, () => (mode === m && !auto ? this.call('climate', 'set_hvac_mode', { entity_id: id, hvac_mode: 'off' }) : svc('set_mode', { mode: m })))))} style="width:44px;height:44px;border-radius:99px;display:flex;align-items:center;justify-content:center;${mode === m ? `background:#fff;color:${c}` : ''}">${ic(i, 22)}</button>`).join('')}</div></div></div><div style="padding:2px 14px 6px 14px">${rooms}${this.switchTime(g, a)}</div></section>`;
    }).join('');
    return `<div class="wrap multi">${this.head('Climate', w ? `${Math.round(w.attributes.temperature)}° outside` : '')}<main><div class="cols">${groups}</div><p class="note">White dot: temperature now; tap it for the history. Gold line: target. The number is the room's priority. With Auto on, the first room that needs heating or cooling picks the mode; tap the lock to keep the group in heat or cool.</p></main></div>`;
  }

  // --- Security
  view_security() {
    const a = this.alarm(), id = this.cfg.alarm, off = a.off || a.gone, home = ['armed_home', 'armed_night'].includes(a.s), hot = a.s === 'triggered';
    const bg = off ? '#34545b' : hot ? 'linear-gradient(160deg,#ff8a7a,#d8362f)' : home ? 'linear-gradient(160deg,#8fdcae,#3f9c8d)' : 'linear-gradient(160deg,#ffbf6e,#ee6f45)', fg = off ? C.ink : '#0c2522';
    const [t, s] = { disarmed: ['Alarm is off', 'Doors are not being watched'], armed_home: ['Armed, you’re home', 'Watching the doors'], armed_night: ['Armed for the night', 'Watching the doors'], armed_away: ['Armed, everyone’s out', 'Watching doors and motion'], arming: ['Arming…', 'Time to leave'], pending: ['Someone came in', 'Turn it off before it sounds'], triggered: ['Alarm is going off', 'Check the cameras'] }[a.s] || ['Alarm is offline', 'Check the Abode app'];
    const arm = (m) => ({ Off: () => this.ask('Turn the alarm off?', 'Doors stop being watched until you turn it back on.', 'Turn off', () => this.call('alarm_control_panel', 'alarm_disarm', { entity_id: id })), Home: () => this.call('alarm_control_panel', 'alarm_arm_home', { entity_id: id }), Away: () => this.ask('Arm for away?', 'Motion inside the house will also set off the alarm.', 'Arm away', () => this.call('alarm_control_panel', 'alarm_arm_away', { entity_id: id })) })[m];
    const onNow = { Off: a.off, Home: home, Away: ['armed_away', 'arming'].includes(a.s) };
    const modes = ['Off', 'Home', 'Away'].map((m) => `<button aria-pressed="${onNow[m]}" ${a.gone ? 'disabled' : this.on(onNow[m] ? () => {} : arm(m))} style="flex:1;font-weight:600;min-height:48px;border-radius:999px;${onNow[m] ? 'background:#fff;color:#0c2522' : ''}">${m}</button>`).join('');
    const door = (d) => {
      const s = this.door(d);
      return `<div class="card" style="border-radius:22px;padding:12px 6px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px">${this.doorArt(d, s.open, 62, 82, 'margin-bottom:6px')}<span style="font-weight:600;line-height:1.2">${esc(d.name)}</span><span style="font-size:14px;color:${s.open ? C.heat : C.sub};line-height:1.2">${s.text}</span>${s.lt ? `<span style="margin-top:4px;display:flex;align-items:center;gap:4px;font-size:14px;font-weight:600;color:${s.lc}">${ic(s.li, 18)}${s.lt}</span>` : ''}${this.doorBtn(d, s.btn, 'align-self:stretch;margin:8px 6px 0')}</div>`;
    };
    const leaks = this.cfg.leaks || [], wet = leaks.filter((l) => this.st(l.entity)?.state === 'on'), gone = leaks.filter((l) => !this.up(l.entity)), others = (this.cfg.otherDoors || []).filter((d) => this.st(d.entity)?.state === 'on');
    const around = [...wet.map((l) => this.row('WaterAlert', C.lamp, l.name, `Sensor has read “wet” for ${ago(Date.now() - new Date(this.st(l.entity).last_changed))}`, 'Check', C.lamp)), leaks.length > wet.length ? this.row('Water', C.ok, wet.length ? 'Other leak sensors' : 'Leak sensors', gone.length ? `${gone.length} offline` : 'No water found', gone.length ? '' : 'Dry', C.ok) : '', this.cfg.otherDoors ? this.row(others.length ? 'DoorOpen' : 'DoorClosed', others.length ? C.heat : C.ok, 'Other doors', others.length ? `Open: ${others.map((d) => d.name).join(', ')}` : 'All closed', others.length ? 'Open' : 'Closed', others.length ? C.heat : C.ok) : ''].join('');
    return `<div class="wrap">${this.head('Security', `${(this.cfg.doors || []).length} doors, ${(this.cfg.doors || []).filter((d) => d.lock && this.up(d.lock)).length} locks online`)}<main><section style="border-radius:28px;padding:40px 16px 16px;background:${bg};color:${fg};display:flex;flex-direction:column;align-items:center;gap:12px"><span style="width:124px;height:124px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:${off ? '#ffffff1f' : '#ffffff66'};box-shadow:${off ? 'none' : '0 0 0 12px #ffffff2b,0 0 0 26px #ffffff17'}">${ic(off ? 'ShieldOffOutline' : home ? 'ShieldHome' : 'ShieldLock', 66)}</span><div style="text-align:center;margin-top:14px" aria-live="polite"><h2 style="font-size:26px;line-height:1.1">${t}</h2><div style="font-size:15px;margin-top:3px">${s}</div></div><div role="group" aria-label="Alarm mode" style="align-self:stretch;display:flex;gap:4px;padding:4px;border-radius:999px;background:#0000002e">${modes}</div></section>${this.dogs()}${this.h2('Doors and locks')}<div class="${(this.cfg.doors || []).length % 3 ? 'g2' : 'g3'}">${(this.cfg.doors || []).map(door).join('')}</div>${around ? `${this.h2('Around the house')}<section class="card pad">${around}</section>` : ''}</main></div>`;
  }

  // --- Cameras: history loads only while this view is open; a video only when tapped
  camOn(c) { return this.up(c.camera) && (c.connected ? this.st(c.connected)?.state === 'on' : true); }
  eventTime(text, seen) { const m = /^(\d\d)-(\d\d) (\d\d):(\d\d)$/.exec(text || ''); if (!m) return seen; const d = new Date(seen); d.setMonth(+m[1] - 1, +m[2]); d.setHours(+m[3], +m[4], 0, 0); return d > seen && d - seen > 864e5 ? new Date(d.setFullYear(d.getFullYear() - 1)) : d; }
  async loadEvents() {
    if (!this._hass || !this.cfg || this.loading) return; this.loading = true;
    const start = new Date(); start.setHours(0, 0, 0, 0); const cams = (this.cfg.cameras || []).filter((c) => c.last);
    try {
      const h = await this.hass.callApi('GET', `history/period/${start.toISOString()}?filter_entity_id=${cams.map((c) => c.last).join(',')}`), out = {};
      for (const list of h) { const cam = cams.find((c) => c.last === list[0]?.entity_id); for (const s of list) { if (!cam || GONE.includes(s.state)) continue; const t = this.eventTime(s.state, new Date(s.last_changed)); if (t >= start) out[cam.name + s.state] = { cam: cam.name, t, kind: KIND(s.attributes?.object_type), url: s.attributes?.video_url }; } }
      this.events = Object.values(out).sort((a, b) => b.t - a.t); this.eventsBad = false;
    } catch (e) { this.eventsBad = true; }
    this.loading = false; this.draw();
  }
  view_cameras() {
    const cams = this.cfg.cameras || [], live = cams.filter((c) => this.camOn(c)), dead = cams.filter((c) => !this.camOn(c)), all = this.events || [], ev = all.filter((e) => this.filter === 'All' || e.kind[0] === this.filter), shown = ev.slice(0, this.more ? 200 : 25);
    const first = all.length ? all[all.length - 1].t.getHours() : 7, h0 = Math.min(first, new Date().getHours()), h1 = new Date().getHours() + 1, span = Math.max(1, h1 - h0), start = new Date(); start.setHours(h0, 0, 0, 0);
    const mark = ev.slice().reverse().map((e, i) => `<span style="position:absolute;left:${clamp((e.t - start) / 36e5 / span * 100, 3, 97)}%;top:${(i % 3) * 13}px;width:20px;height:20px;margin-left:-10px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:${e.kind[2]};color:#10262a">${ic(e.kind[1], 13)}</span>`).join('');
    const step = Math.ceil(span / 5), hrs = []; for (let i = h0; i <= h1; i += step) hrs.push(`${i % 12 || 12} ${i % 24 < 12 ? 'AM' : 'PM'}`);
    const tile = (c) => { const p = this.st(c.camera)?.attributes.entity_picture; return `<button aria-label="${esc(c.name)}, watch live" ${this.on(() => this.fire('hass-more-info', { entityId: c.camera }))} style="position:relative;border-radius:22px;overflow:hidden;background:${C.card};color:#fff;aspect-ratio:172/116">${p ? `<img src="${esc(p)}" alt="" style="width:100%;height:100%;object-fit:cover;display:block">` : ''}<span style="position:absolute;left:8px;bottom:8px;display:flex;align-items:center;gap:5px;font-size:14px;font-weight:600;background:#0b1c1fc9;border-radius:99px;padding:4px 11px 4px 7px">${ic('Play', 16, C.lamp)}${esc(c.name)}</span></button>`; };
    return `<div class="wrap">${this.headBack('Cameras', `${live.length} of ${cams.length} online`)}<main><div class="g2">${live.map(tile).join('')}</div>${this.h2('Today', this.events ? `${all.length} events` : this.eventsBad ? '' : 'Loading…')}${this.eventsBad ? '<p class="note">The history could not be loaded. It tries again in 30 seconds.</p>' : ''}${all.length ? `<section class="card" style="padding:14px 16px 12px"><div aria-hidden="true" style="position:relative;height:52px">${mark}</div><div style="display:flex;justify-content:space-between;font-size:13px;color:${C.sub}">${hrs.map((h) => `<span>${h}</span>`).join('')}</div></section><div class="seg" role="group" aria-label="Show">${[['All', 'All'], ['Person', 'People'], ['Vehicle', 'Cars'], ['Animal', 'Animals']].map(([k, l]) => `<button style="font-size:15px" aria-pressed="${this.filter === k}" ${this.on(() => { this.filter = k; })}>${l}</button>`).join('')}</div><section class="card pad" style="padding:4px 14px">${shown.map((e) => `<div class="row"><span class="orb" style="width:40px;height:40px;background:${e.kind[2]};color:#10262a">${ic(e.kind[1], 23)}</span><span class="t"><b style="font-weight:600">${e.kind[0]}</b><i>${esc(e.cam)}, ${clock(e.t)}</i></span>${e.url ? `<button aria-label="Play ${esc(e.kind[0])}, ${esc(e.cam)}, ${clock(e.t)}" ${this.on(() => { this.video = { url: e.url, title: `${e.kind[0]}, ${e.cam}, ${clock(e.t)}` }; })} style="flex:none;width:44px;height:44px;border-radius:50%;background:${C.card2};display:flex;align-items:center;justify-content:center">${ic('Play', 24)}</button>` : ''}</div>`).join('') || '<p class="note" style="padding:14px 4px">Nothing of this kind today.</p>'}</section>${ev.length > shown.length ? `<button class="big" style="background:${C.card2};color:${C.ink}" ${this.on(() => { this.more = true; })}>Show all ${ev.length}</button>` : ''}` : this.events ? '<p class="note">No events yet today.</p>' : ''}${dead.length ? `${this.h2('Offline')}<section class="card pad">${dead.map((c) => { const b = this.st(c.battery)?.state; return this.row('Cctv', C.heat, c.name, b != null && !GONE.includes(b) && +b <= 15 ? `Battery ${b}%: needs charging` : 'Not connected'); }).join('')}</section>` : ''}</main></div>`;
  }

  // --- Upkeep
  view_upkeep() {
    const low = this.lowBatteries(), lost = this.lostSensors(), off = (this.cfg.offline || []).map((o) => ({ ...o, n: (o.entities || []).filter((e) => !this.up(e)).length })).filter((o) => o.n);
    const bat = (v) => `<span style="flex:none;display:flex;align-items:center;gap:8px;font-weight:600;color:${C.heat}"><span style="position:relative;width:34px;height:17px;border:2px solid;border-radius:4px"><span style="position:absolute;left:2px;top:2px;bottom:2px;width:${clamp(v, 6, 90) * 0.26}px;background:currentColor;border-radius:1px"></span></span>${Math.round(v)}%</span>`;
    return `<div class="wrap">${this.headBack('Upkeep', 'What needs a hand')}<main>${lost.length ? `${this.h2('Room sensors')}<section class="card pad">${lost.map(({ m, h }) => this.row('AlertCircleOutline', C.alert, (this.cfg.rooms.concat(this.cfg.blanks || []).find((x) => x.climate === m.climate_entity) || m).name, `${this.lostText(h)} Check its battery.`, h.lost.kind === 'offline' ? 'Offline' : 'Silent', C.alert)).join('')}</section>` : ''}${low.length ? `${this.h2('Charge or replace')}<section class="card pad">${low.map((b) => this.row(b.icon || 'BatteryAlertVariantOutline', C.heat, b.name, b.note || '').replace(/<\/div>$/, `${bat(b.v)}</div>`)).join('')}</section>` : ''}${off.length ? `${this.h2('Offline')}<section class="card pad">${off.map((o) => this.row(o.icon || 'WifiOff', C.lamp, o.name, o.note || '', o.entities.length > 1 ? `${o.n} of ${o.entities.length}` : 'Offline', C.lamp)).join('')}</section>` : ''}${!low.length && !off.length && !lost.length ? '<p class="note">Everything is charged and online.</p>' : ''}${(this.cfg.planned || []).length ? `${this.h2('Still to connect')}<div class="g2">${this.cfg.planned.map((p) => `<div class="card" style="border-radius:22px;padding:14px 12px;display:flex;flex-direction:column;gap:5px">${orb(p.icon, C.cool, 40)}<span style="font-weight:600;line-height:1.2">${esc(p.name)}</span><span style="font-size:13px;color:${C.sub}">${esc(p.note || '')}</span></div>`).join('')}</div>` : ''}</main></div>`;
  }
}
const KIND = (t) => ({ person: ['Person', 'Account', C.cool], vehicle: ['Vehicle', 'Car', C.lamp], animal: ['Animal', 'Paw', C.ok] })[String(t || '').toLowerCase()] || ['Motion', 'Cctv', '#c9d6d4'];
const WEATHER = (s, day) => (/rain|pour|snow|hail|lightning/.test(s) ? 'Water' : /clear|sunny/.test(s) ? (day ? 'WhiteBalanceSunny' : 'WeatherNight') : 'WeatherPartlyCloudy');
if (!customElements.get('msc-home-dashboard')) customElements.define('msc-home-dashboard', HomeDashboard);
