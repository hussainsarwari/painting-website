import CinematicScene from "@/components/animations/CinematicScene";

export default function CraftStory() {
  return (
    <CinematicScene
      ariaLabel="Craft"
      variant="clipOpen"
      height="340vh"
      heightMobile="230vh"
      veil={0.5}
      imageSrc="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=2000&q=80"
      imageAlt="Sunlit interior with carefully painted walls and trim"
      lines={[
        { text: "Prepared with care.", motion: "verticalToHorizontal" },
        { text: "Finished with precision.", motion: "growShrink" },
        { text: "Built for Toronto living.", motion: "opacityPulse" },
      ]}
    />
  );
}
