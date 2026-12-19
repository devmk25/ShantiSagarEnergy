import React from 'react'

// Frame the original client poster in its native 1254 × 1254 coordinates.
export default function HeroInverter(){
  return <div className="showcase">
    <div className="solarRing" aria-hidden="true"/>
        <InverterImage className="sunnyBoy"/>
  </div>
}

export function InverterImage({className}){
  const id=React.useId()
  return <svg className={className} viewBox="98 206 692 828" role="img" aria-label="Red SMA Sunny Boy solar inverter">
      <defs>
        <clipPath id={id}>
          <path d="M129 291 Q133 225 203 216 L694 222 Q760 225 770 292 L779 835 Q779 898 722 912 L680 913 Q675 902 667 902 H239 Q229 902 224 913 H188 Q120 909 119 840 L119 790 Q96 754 121 711 Z"/>
          <path d="M302 900 H335 V943 L323 948 L329 986 L336 986 L352 947 L343 941 V900 H375 L372 942 L362 946 L346 994 L343 1015 Q328 1019 318 1014 V993 L321 986 L314 947 L303 944 Z"/>
          <path d="M522 899 H540 V1016 H524 Z M593 899 H653 Q663 932 649 967 L646 1008 L641 1023 Q620 1027 605 1022 L603 1011 L596 1006 L594 953 Z"/>
        </clipPath>
      </defs>
      <image href="/12.jpg" width="1254" height="1254" clipPath={'url(#'+id+')'} fetchPriority="high"/>
    </svg>
}

