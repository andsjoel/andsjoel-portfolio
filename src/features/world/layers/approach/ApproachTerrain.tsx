import { positionWithinLayer } from '../../../../engine/projection'
import { approachPlanes, beachPathPlane } from '../../world.config'
import { landing } from './landing'

export function ApproachTerrain() {
  return (
    <g data-element="approach-terrain">
      <path fill="var(--green)" d="M-580 788C-128 791 90 732 345 738C548 743 693 768 879 762C968 760 1007 759 1083 765L1330 962H-580Z" />
      <path fill="var(--green-deep)" d="M-580 866C-238 865-12 806 231 795C447 786 557 834 731 831C804 830 871 805 919 785L1071 924L1640 1200H-580Z" />
      <path fill="var(--green)" d="M1028 783C1097 774 1170 773 1234 786C1314 803 1371 821 1478 798C1652 760 1788 779 1901 799C2094 832 2287 778 2500 765V1230H1280Z" />
    </g>
  )
}

export function BeachTrail({ progress }: { progress: number }) {
  const tip = [1275, 731] as const
  const [x, y] = positionWithinLayer(tip, beachPathPlane, approachPlanes.ground, progress, progress ** 2)
  const dx = x - tip[0]
  const dy = y - tip[1]
  const bend = (px: number, py: number, weight: number) => `${px + dx * weight} ${py + dy * weight}`
  const narrowing = 170 * progress * (1 - progress)
  const innerBend = (px: number, py: number, weight: number, inset: number) =>
    bend(px - narrowing * inset, py, weight)
  const { center, halfWidth, y: foot } = landing.beach

  return (
    <g data-element="beach-trail">
      <path fill="var(--sand)" d={`
        M${center - halfWidth} ${foot + 1}
        C912 754 ${bend(976, 750, .18)} ${bend(1041, 756, .35)}
        C${bend(1131, 764, .62)} ${bend(1200, 754, .85)} ${bend(...tip, 1)}
        C${bend(1290, 726, 1)} ${bend(1315, 723, 1)} ${bend(1326, 725, 1)}
        C${bend(1336, 729, 1)} ${innerBend(1310, 738, .96, .22)} ${innerBend(1289, 746, .88, .48)}
        C${innerBend(1224, 772, .73, 1)} ${innerBend(1190, 785, .59, 1)} ${innerBend(1108, 783, .39, .56)}
        C${innerBend(1062, 782, .2, .28)} 1035 779 ${center + halfWidth} ${foot + 1}Z`} />
      <path fill="var(--wood-glow)" d="M893 784C905 775 925 770 952 769C977 768 1014 772 1027 784Z" />
    </g>
  )
}

export function MiddleGroundVegetation() {
  return (
    <g data-element="middle-ground-vegetation">
      <path fill="var(--green-pale)" d="M719 792C668 793 630 772 636 754C641 738 668 749 688 762C703 773 714 784 719 792Z" />
      <path fill="var(--green-leaf)" d="M719 792C701 773 697 744 710 734C724 723 740 749 734 769C731 779 725 787 719 792Z" />
      <path fill="var(--green-deep)" d="M1282 813C1300 788 1329 773 1348 778C1363 782 1352 795 1331 803C1314 809 1298 812 1282 813Z" />
      <path fill="var(--green-leaf)" d="M1282 813C1265 799 1256 775 1264 764C1273 752 1290 765 1295 782C1298 795 1291 807 1282 813Z" />
    </g>
  )
}
