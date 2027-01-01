import type { ImageMetadata } from 'astro';

import kuchiDragon from '../assets/work/featured/kuchi-dragon-punch.jpg';
import kuchiTeaShop from '../assets/work/featured/kuchi-tea-shop.jpg';
import kuchiFurnace from '../assets/work/featured/kuchi-furnace.jpg';
import kuchiSword from '../assets/work/featured/kuchi-sword.jpg';
import kuchiFighters from '../assets/work/featured/kuchi-fighters.jpg';
import kuchiJapan from '../assets/work/featured/kuchi-japan.jpg';
import kuchiAfrica from '../assets/work/featured/kuchi-africa.jpg';
import kuchiMarket from '../assets/work/featured/kuchi-market.jpg';
import pushStartPad from '../assets/work/featured/push-start-pad.jpg';
import pushStartPadDetail from '../assets/work/featured/push-start-pad-detail.jpg';
import pushUnityStart from '../assets/work/featured/push-unity-start.jpg';
import pushUnityHex from '../assets/work/featured/push-unity-hex.jpg';
import pushUnityBumpers from '../assets/work/featured/push-unity-bumpers.jpg';
import pushUnitySweepers from '../assets/work/featured/push-unity-sweepers.jpg';
import pushUnityCourse from '../assets/work/featured/push-unity-course.jpg';
import pushDesks from '../assets/work/featured/push-desks.jpg';
import pushBooks from '../assets/work/featured/push-books.jpg';
import pushOpenBook from '../assets/work/featured/push-open-book.jpg';

export interface Game {
  title: string;
  tagline: string;
  status: { label: string; live: boolean };
  /** Who made it. Shown prominently. */
  credit: string;
  summary: string;
  tools: string[];
  facts: { value: string; label: string }[];
  /** The first image is the large one; the next four are thumbnails. All open in the gallery. */
  images: { src: ImageMetadata; alt: string }[];
  links: { label: string; href: string }[];
  builtTitle: string;
  built: { title: string; text: string }[];
  /** Only for games in development. Move items between the lists as work gets finished. */
  roadmap?: { done: string[]; doing: string[]; next: string[] };
}

export const games: Game[] = [
  {
    title: 'Kuchi Veeran',
    tagline: 'Thin as a stick, hits like a truck.',
    status: { label: 'Released · Free to play', live: true },
    credit: 'Solo project. Made completely by me and released under my studio name, Nerd Studio.',
    summary:
      'A 2D stickman fighting game about one quiet guy at a tea shop and everyone who picks a fight with him. It plays offline, with no ads and no account.',
    tools: ['Godot', 'GDScript', 'Windows', 'Linux', 'Android'],
    facts: [
      { value: '11', label: 'Boss levels' },
      { value: '5', label: 'Weapons' },
      { value: '5', label: 'Worlds' },
      { value: '4', label: 'Fighters' },
    ],
    images: [
      { src: kuchiDragon, alt: 'Stickman fighter releasing a red dragon with the bare-hands special' },
      { src: kuchiTeaShop, alt: 'Fight in front of a Tamil tea shop in the India world' },
      { src: kuchiFurnace, alt: 'Hammer fight against The Furnace, a horned boss in a foundry' },
      { src: kuchiSword, alt: 'Sword finisher with blue slashes crossing a black screen' },
      { src: kuchiFighters, alt: 'Character select screen with the four fighters' },
      { src: kuchiJapan, alt: 'Flying knee on the rooftops of the Japan world' },
      { src: kuchiAfrica, alt: 'Stomp attack on the savanna in the Africa world' },
      { src: kuchiMarket, alt: 'Fight against two enemies in the Pallavaram market level' },
    ],
    links: [{ label: 'Play it on itch.io', href: 'https://nerd-studio.itch.io/kuchi-veeran' }],
    builtTitle: 'What I made',
    built: [
      { title: 'Combat', text: 'Light and heavy attacks, launchers, dashes and parries. Every weapon has its own special and finisher.' },
      { title: 'Worlds and bosses', text: 'Ink World, India, Japan, America and Africa, with a boss at the end of every level.' },
      { title: 'Progression', text: 'A training mode and a skill tree you unlock with stars.' },
      { title: 'Controls', text: 'Controller with vibration, keyboard and mouse, and touch buttons players can move and resize.' },
      { title: 'Release', text: 'Builds for three platforms, the store page and a press kit, plus updates based on player reports.' },
    ],
  },
  {
    title: 'Push Arena',
    tagline: 'Race your friends. Push them off.',
    status: { label: 'In development', live: false },
    credit: 'Two-person team. I work on gameplay, multiplayer and 3D art; my teammate set up the build and release pipeline.',
    summary:
      'A slapstick 3D multiplayer race and brawler for PC. Floppy characters sprint through a giant classroom, punching, diving and tackling each other into the void.',
    tools: ['Unity 6', 'C#', 'Netcode for GameObjects', 'Blender'],
    facts: [
      { value: '3 / 8', label: 'Dev stages done' },
      { value: '4–16', label: 'Players planned' },
      { value: '3', label: 'Push abilities' },
    ],
    images: [
      { src: pushUnityStart, alt: 'In Unity: players leaving the lunch-box start platform (work in progress)' },
      { src: pushUnityHex, alt: 'In Unity: players crossing the hexagon tiles on the greybox course' },
      { src: pushUnityBumpers, alt: 'In Unity: players dodging between bumpers on the greybox course' },
      { src: pushStartPad, alt: 'Start platform modeled as an open red lunch box with a START chalkboard in the lid' },
      { src: pushDesks, alt: 'Classroom desks and chairs in several colour variants' },
      { src: pushUnitySweepers, alt: 'In Unity: rotating sweeper arms near the finish gate' },
      { src: pushUnityCourse, alt: 'In Unity: the full greybox course from start to finish' },
      { src: pushStartPadDetail, alt: 'Close-up of the start platform with megaphone, buttons and stickers' },
      { src: pushBooks, alt: 'Set of stylized classroom books with illustrated covers' },
      { src: pushOpenBook, alt: 'Open notebook prop with a hand-written game plan' },
    ],
    links: [],
    builtTitle: 'Where it stands',
    built: [],
    roadmap: {
      done: [
        'Online rooms with a 6-character join code',
        'Run, jump, dive and slide movement',
        'Floppy character animation and follow camera',
        'Heavy Punch, Dash Push and Jump Slam',
        'Knockback, stun and domino knockouts',
        'Automated tests and Windows builds',
      ],
      doing: [
        'Classroom Chaos, the first map: greybox course is playable',
        'Classroom props: start platform, desks and books',
        'Modular track pieces: ramps, beams, bumpers and sweepers',
      ],
      next: [
        'Checkpoints, moving obstacles and falling tiles',
        'Full match: countdown, lives, timer and finish line',
        'Scoring, leaderboard and rematch',
        'Menus, in-game HUD and character wardrobe',
        'Music, sound and visual effects',
        'Beta playtests, then the PC release',
      ],
    },
  },
];
