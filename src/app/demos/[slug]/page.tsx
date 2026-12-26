import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { 
  CafeTemplate, 
  GymTemplate, 
  SalonTemplate, 
  ServicesTemplate, 
  GeneralTemplate,
  ArchitectureTemplate,
  BoutiqueTemplate
} from "@/components/demo/Templates";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  // Fetch lead data from Supabase
  const { data: lead, error } = await supabase
    .from("leads")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !lead) {
    return notFound();
  }

  // Sanitize lead copy for client-facing demo presentation
  let cleanTagline = lead.tagline || "";
  if (cleanTagline.includes("[Score:")) {
    cleanTagline = cleanTagline.replace(/\[Score:.*?\]/g, "").trim();
  }

  let cleanDescription = lead.description || "";
  if (cleanDescription.startsWith("{") && cleanDescription.endsWith("}")) {
    try {
      const parsed = JSON.parse(cleanDescription);
      cleanDescription = parsed.summary || "";
    } catch {
      cleanDescription = "";
    }
  }

  const cleanLead = {
    ...lead,
    tagline: cleanTagline || "Bespoke Architectural Craft & Engineering",
    description: cleanDescription || "Elevating spaces through meticulous craftsmanship, timeless design, and precision execution."
  };

  // Render template based on category
  const category = (cleanLead.category || "").toLowerCase();
  const industry = (cleanLead.industry || "").toLowerCase();

  // Route design and architecture businesses to the premium ArchitectureTemplate
  if (
    category === "architecture" || 
    industry.includes("architect") || 
    industry.includes("interior") || 
    industry.includes("design") ||
    industry.includes("construction") ||
    industry.includes("builder")
  ) {
    return <ArchitectureTemplate lead={cleanLead} />;
  }

  // Route fashion, luxury furniture, boutique to BoutiqueTemplate
  if (
    category === "boutique" ||
    industry.includes("boutique") ||
    industry.includes("fashion") ||
    industry.includes("clothing") ||
    industry.includes("apparel") ||
    industry.includes("furniture")
  ) {
    return <BoutiqueTemplate lead={cleanLead} />;
  }

  switch (category) {
    case "cafe":
      return <CafeTemplate lead={cleanLead} />;
    case "gym":
      return <GymTemplate lead={cleanLead} />;
    case "salon":
      return <SalonTemplate lead={cleanLead} />;
    case "services":
      return <ServicesTemplate lead={cleanLead} />;
    default:
      return <GeneralTemplate lead={cleanLead} />;
  }
}

