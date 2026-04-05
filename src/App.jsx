import { useState, useRef } from "react";

const COLORS = {
  bg: "#0a0f0a",
  bgCard: "#111a11",
  bgCardHover: "#162016",
  border: "#2a3d2a",
  borderGold: "#c9a84c",
  gold: "#c9a84c",
  goldLight: "#e2c97e",
  goldDim: "#8a6f2e",
  green: "#2d5a27",
  greenLight: "#3d7a35",
  greenBright: "#4a9040",
  text: "#f0ead6",
  textMuted: "#8a9e8a",
  textDim: "#5a6e5a",
  dark: "#060c06",
  success: "#3d7a35",
};

const CATEGORIES = ["👕 Tops", "👖 Bottoms", "👗 Dresses", "🧥 Outerwear", "👟 Shoes", "👜 Accessories"];

const TAG_COLORS = [COLORS.gold, COLORS.greenLight, COLORS.goldDim, COLORS.greenBright, COLORS.goldLight, COLORS.green];

function Pill({ label, color, onClick, small }) {
  return (
    <span
      onClick={onClick}
      style={{
        background: color + "18",
        color: color,
        border: `1px solid ${color}55`,
        borderRadius: 999,
        padding: small ? "2px 10px" : "4px 14px",
        fontSize: small ? 10 : 11,
        fontWeight: 600,
        cursor: onClick ? "pointer" : "default",
        whiteSpace: "nowrap",
        fontFamily: "'Cormorant Garamond', serif",
        letterSpacing: "0.04em",
        transition: "all 0.25s ease",
      }}
    >
      {label}
    </span>
  );
}

function ClothingCard({ item, onSelect, selected, onRemove }) {
  return (
    <div
      onClick={() => onSelect && onSelect(item)}
      style={{
        background: selected ? COLORS.bgCardHover : COLORS.bgCard,
        borderRadius: 14,
        border: `1px solid ${selected ? COLORS.gold : COLORS.border}`,
        boxShadow: selected ? `0 0 20px ${COLORS.gold}22, 0 4px 20px #00000080` : "0 4px 20px #00000060",
        overflow: "hidden",
        cursor: onSelect ? "pointer" : "default",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        transform: selected ? "scale(1.02) translateY(-2px)" : "scale(1)",
      }}
    >
      {onRemove && (
        <button
          onClick={(e) => { e.stopPropagation(); onRemove(item.id); }}
          style={{
            position: "absolute", top: 7, right: 7, zIndex: 2,
            background: "#00000080", border: `1px solid ${COLORS.border}`, borderRadius: 999,
            width: 22, height: 22, fontSize: 11, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: COLORS.textMuted, backdropFilter: "blur(4px)",
            transition: "all 0.2s ease",
          }}
        >✕</button>
      )}
      <div style={{
        width: "100%", aspectRatio: "1/1", background: COLORS.dark,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 52, overflow: "hidden",
      }}>
        {item.image
          ? <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }} />
          : <span style={{ filter: "grayscale(0.3)" }}>{item.emoji || "👕"}</span>
        }
      </div>
      <div style={{ padding: "10px 12px 12px" }}>
        <div style={{ fontWeight: 600, fontSize: 12, color: COLORS.text, fontFamily: "'Cormorant Garamond', serif", marginBottom: 5, letterSpacing: "0.02em" }}>
          {item.name}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          <Pill label={item.category.split(" ").slice(1).join(" ")} color={TAG_COLORS[CATEGORIES.indexOf(item.category) % TAG_COLORS.length]} small />
          {item.color && <Pill label={item.color} color={COLORS.goldDim} small />}
        </div>
      </div>
    </div>
  );
}

function OutfitCard({ outfit, onDelete }) {
  return (
    <div style={{
      background: COLORS.bgCard,
      borderRadius: 16,
      border: `1px solid ${COLORS.border}`,
      boxShadow: "0 4px 24px #00000070",
      padding: 18,
      position: "relative",
      transition: "all 0.3s ease",
    }}>
      {/* Gold top accent line */}
      <div style={{ position: "absolute", top: 0, left: 20, right: 20, height: "1px", background: `linear-gradient(90deg, transparent, ${COLORS.gold}66, transparent)` }} />
      {onDelete && (
        <button onClick={() => onDelete(outfit.id)} style={{
          position: "absolute", top: 12, right: 12,
          background: "#00000060", border: `1px solid ${COLORS.border}`, borderRadius: 999,
          width: 24, height: 24, fontSize: 11, cursor: "pointer",
          color: COLORS.textMuted, transition: "all 0.2s ease",
        }}>✕</button>
      )}
      <div style={{ fontWeight: 600, fontSize: 16, color: COLORS.goldLight, fontFamily: "'Cormorant Garamond', serif", marginBottom: 4, letterSpacing: "0.05em" }}>
        {outfit.name}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
        {outfit.items.map(item => (
          <div key={item.id} style={{
            width: 56, height: 56, borderRadius: 10,
            background: item.image ? "transparent" : COLORS.dark,
            backgroundImage: item.image ? "linear-gradient(45deg, #1a2a1a 25%, transparent 25%), linear-gradient(-45deg, #1a2a1a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1a2a1a 75%), linear-gradient(-45deg, transparent 75%, #1a2a1a 75%)" : "none",
            backgroundSize: "8px 8px",
            backgroundPosition: "0 0, 0 4px, 4px -4px, -4px 0px",
            overflow: "hidden",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 24, border: `1px solid ${COLORS.border}`,
          }}>
            {item.image
              ? <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "3px" }} />
              : item.emoji || "👕"
            }
          </div>
        ))}
      </div>
      {outfit.note && <div style={{ fontSize: 12, color: COLORS.textMuted, fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}>✦ {outfit.note}</div>}
    </div>
  );
}

function LoadingDots() {
  return (
    <span style={{ display: "inline-flex", gap: 5, alignItems: "center" }}>
      {[0,1,2].map(i => (
        <span key={i} style={{
          width: 6, height: 6, borderRadius: "50%", background: COLORS.gold,
          display: "inline-block",
          animation: `goldPulse 1.2s ${i * 0.2}s infinite`,
          boxShadow: `0 0 6px ${COLORS.gold}88`,
        }} />
      ))}
      <style>{`@keyframes goldPulse { 0%,80%,100%{transform:translateY(0);opacity:0.4} 40%{transform:translateY(-5px);opacity:1} }`}</style>
    </span>
  );
}

// ---- Main App ----
export default function WardrobeAI() {
  const [tab, setTab] = useState("wardrobe");
  const [wardrobe, setWardrobe] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [pendingItem, setPendingItem] = useState(null);
  const [pendingImage, setPendingImage] = useState(null);
  const [outfitBuilderItems, setOutfitBuilderItems] = useState([]);
  const [outfitName, setOutfitName] = useState("");
  const [outfitNote, setOutfitNote] = useState("");
  const [aiOutfit, setAiOutfit] = useState(null);
  const [genSeason, setGenSeason] = useState("");
  const [genOccasion, setGenOccasion] = useState("");
  const [genMustId, setGenMustId] = useState("");
  const [genStep, setGenStep] = useState(""); // "searching" | "styling" | ""
  const [filterCat, setFilterCat] = useState("All");
  const [successMsg, setSuccessMsg] = useState("");
  const fileRef = useRef();
  const cameraRef = useRef();

  const showSuccess = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 2500);
  };

  // Analyze image with Claude
  const analyzeClothing = async (base64, mimeType) => {
    setAnalyzing(true);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: mimeType, data: base64 } },
              { type: "text", text: `You are a fashion expert. Look carefully at this clothing item and identify exactly what it is.

CATEGORY RULES — pick the single most accurate one:
- "👕 Tops" = shirts, blouses, t-shirts, tank tops, crop tops, hoodies, sweaters, anything worn on the upper body ONLY
- "👖 Bottoms" = jeans, pants, trousers, shorts, skirts, leggings, anything worn on the lower body ONLY
- "👗 Dresses" = one-piece garments covering both top and bottom
- "🧥 Outerwear" = jackets, coats, blazers, cardigans worn over other clothes
- "👟 Shoes" = any footwear including sneakers, boots, heels, sandals
- "👜 Accessories" = bags, hats, belts, scarves, jewelry, sunglasses

IMPORTANT: Jeans, pants, shorts, skirts = ALWAYS "👖 Bottoms". Never call them a Top.

Respond ONLY with a JSON object (no markdown, no backticks):
{
  "name": "short descriptive name (e.g. Wide-Leg Blue Jeans)",
  "category": "one of the exact category strings above",
  "color": "main color(s)",
  "style": "brief style tag (e.g. Casual, Formal, Sporty)",
  "emoji": "one relevant emoji"
}` }
            ]
          }]
        })
      });
      const data = await response.json();
      const text = data.content.map(b => b.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      return JSON.parse(clean);
    } catch (e) {
      return { name: "New Item", category: "👕 Tops", color: "Unknown", style: "Casual", emoji: "👕" };
    } finally {
      setAnalyzing(false);
    }
  };

  // Remove background using canvas — AI-guided mask via Claude vision
  const removeBackground = async (base64, mimeType) => {
    try {
      // Ask Claude to describe the clothing item's position and dominant colors for masking
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 600,
          messages: [{
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: mimeType, data: base64 } },
              { type: "text", text: `Analyze this clothing photo and respond ONLY with JSON (no backticks):
{
  "bgColors": ["list up to 5 hex colors that are BACKGROUND (floor, wall, furniture, NOT the clothing item)"],
  "clothingCenter": { "x": 0.0-1.0, "y": 0.0-1.0 },
  "clothingApproxBounds": { "left": 0.0, "top": 0.0, "right": 1.0, "bottom": 1.0 },
  "bgIsUniform": true or false
}` }
            ]
          }]
        })
      });
      const data = await response.json();
      const text = data.content.map(b => b.text || "").join("");
      const clean = text.replace(/\`\`\`json|\`\`\`/g, "").trim();
      const hints = JSON.parse(clean);

      // Use canvas to process the image
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const pixels = imageData.data;
          const w = canvas.width;
          const h = canvas.height;

          // Parse background colors from Claude's hints
          const bgRgbs = (hints.bgColors || []).map(hex => {
            const r = parseInt(hex.slice(1,3),16);
            const g = parseInt(hex.slice(3,5),16);
            const b = parseInt(hex.slice(5,7),16);
            return [r,g,b];
          });

          const colorDist = (r1,g1,b1,r2,g2,b2) =>
            Math.sqrt((r1-r2)**2 + (g1-g2)**2 + (b1-b2)**2);

          // Sample corners/edges for background color
          const edgeSamples = [];
          const samplePoints = [
            [0,0],[w-1,0],[0,h-1],[w-1,h-1],
            [Math.floor(w/2),0],[Math.floor(w/2),h-1],
            [0,Math.floor(h/2)],[w-1,Math.floor(h/2)],
            [Math.floor(w*0.25),0],[Math.floor(w*0.75),0],
            [Math.floor(w*0.25),h-1],[Math.floor(w*0.75),h-1],
          ];
          samplePoints.forEach(([x,y]) => {
            const i = (y * w + x) * 4;
            edgeSamples.push([pixels[i], pixels[i+1], pixels[i+2]]);
          });

          const threshold = 55;
          for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i], g = pixels[i+1], b = pixels[i+2];
            let isBg = false;

            // Check against edge-sampled background
            for (const [er,eg,eb] of edgeSamples) {
              if (colorDist(r,g,b,er,eg,eb) < threshold) { isBg = true; break; }
            }
            // Check against Claude's identified background colors
            if (!isBg) {
              for (const [br,bg2,bb] of bgRgbs) {
                if (colorDist(r,g,b,br,bg2,bb) < threshold + 15) { isBg = true; break; }
              }
            }

            if (isBg) pixels[i+3] = 0; // make transparent
          }

          // Smooth edges with a gentle alpha pass
          const finalData = ctx.getImageData(0, 0, w, h);
          for (let y = 1; y < h-1; y++) {
            for (let x = 1; x < w-1; x++) {
              const idx = (y * w + x) * 4;
              if (pixels[idx+3] === 0) continue;
              // If surrounded by transparent pixels on 2+ sides, soften
              const neighbors = [
                pixels[((y-1)*w+x)*4+3],
                pixels[((y+1)*w+x)*4+3],
                pixels[(y*w+x-1)*4+3],
                pixels[(y*w+x+1)*4+3],
              ];
              const transparentCount = neighbors.filter(a => a === 0).length;
              if (transparentCount >= 2) pixels[idx+3] = 128;
            }
          }

          ctx.putImageData(imageData, 0, 0);
          resolve(canvas.toDataURL("image/png"));
        };
        img.src = "data:" + mimeType + ";base64," + base64;
      });
    } catch(e) {
      // If removal fails, return original
      return "data:" + mimeType + ";base64," + base64;
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = ev.target.result;
      const base64 = dataUrl.split(",")[1];
      const mimeType = file.type;
      setAnalyzing(true);
      // Run both in parallel for speed
      const [info, cleanImage] = await Promise.all([
        analyzeClothing(base64, mimeType),
        removeBackground(base64, mimeType),
      ]);
      setPendingItem({ ...info, image: cleanImage, id: Date.now() });
      setPendingImage(cleanImage);
      setAnalyzing(false);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const confirmAddItem = () => {
    if (!pendingItem) return;
    setWardrobe(prev => [pendingItem, ...prev]);
    setPendingItem(null);
    setPendingImage(null);
    showSuccess("✨ Added to your wardrobe!");
  };

  const removeItem = (id) => setWardrobe(prev => prev.filter(i => i.id !== id));

  // AI Outfit Generator with web search for style references
  const generateOutfit = async ({ season, occasion, mustIncludeId }) => {
    if (wardrobe.length < 2) return;
    setAiLoading(true);
    setAiOutfit(null);
    setGenStep("searching");
    try {
      const catalog = wardrobe.map(i => `ID:${i.id} | ${i.name} | ${i.category} | ${i.color} | ${i.style}`).join("\n");
      const mustLine = mustIncludeId ? `\nYou MUST include item with ID:${mustIncludeId} in the outfit.` : "";

      // Step 1: Use web search to get real style references first
      setGenStep("searching");
      const mustItem = mustIncludeId ? wardrobe.find(i => i.id === mustIncludeId) : null;
      const searchContext = mustItem
        ? `${mustItem.name} ${occasion} outfit ${season} fashion styling`
        : `${season} ${occasion} outfit ideas fashion styling combinations`;

      const searchResponse = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1200,
          tools: [{ type: "web_search_20250305", name: "web_search" }],
          messages: [{
            role: "user",
            content: `Search for: "${searchContext} site:pinterest.com OR site:whowhatwear.com OR site:refinery29.com OR site:byrdie.com"

Find real outfit combinations and styling rules for ${season} ${occasion} looks. What clothing pieces work well together? What color combinations are stylish? What should and shouldn't be paired? Give me concrete fashion rules based on the results.`
          }]
        })
      });

      const searchData = await searchResponse.json();
      const styleInsights = searchData.content
        .map(b => b.type === "text" ? b.text : "")
        .filter(Boolean).join("\n");

      // Step 2: Use those insights to pick from the actual wardrobe
      setGenStep("styling");
      const outfitResponse = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 800,
          messages: [{
            role: "user",
            content: `You are a fashion stylist. You just researched current style trends and here are your notes:

---STYLE RESEARCH---
${styleInsights}
---END RESEARCH---

Now, using ONLY the items below (do not invent items), pick 2-4 pieces that form a genuinely stylish, cohesive outfit. Apply the fashion rules from your research — think about color harmony, proportion, style compatibility, and occasion-appropriateness. Reject any combinations that clash or look bad together.

MY WARDROBE (ONLY use these):
${catalog}

Requirements:
- Season: ${season}
- Occasion: ${occasion}${mustLine}
- Items must actually look good together based on real fashion principles
- Consider color, texture, and style compatibility

Respond ONLY with JSON (no backticks, no markdown):
{"outfitName":"creative outfit name","itemIds":[IDs as numbers],"tip":"specific styling tip mentioning why these pieces work together","styleReason":"one sentence explaining the color/style harmony"}`
          }]
        })
      });

      const outfitData = await outfitResponse.json();
      const text = outfitData.content.map(b => b.text || "").join("");
      const clean = text.replace(/\`\`\`json|\`\`\`/g, "").trim();
      const result = JSON.parse(clean);
      const outfitItems = result.itemIds.map(id => wardrobe.find(i => i.id == id)).filter(Boolean);
      setAiOutfit({ ...result, items: outfitItems });
    } catch (e) {
      setAiOutfit({ outfitName: "Oops!", items: [], tip: "Couldn't generate — try again!" });
    } finally {
      setAiLoading(false);
      setGenStep("");
    }
  };

  const saveAiOutfit = () => {
    if (!aiOutfit || !aiOutfit.items.length) return;
    setOutfits(prev => [{ id: Date.now(), name: aiOutfit.outfitName, items: aiOutfit.items, note: aiOutfit.tip }, ...prev]);
    setAiOutfit(null);
    showSuccess("💾 Outfit saved!");
  };

  // Manual outfit builder
  const toggleOutfitItem = (item) => {
    setOutfitBuilderItems(prev =>
      prev.find(i => i.id === item.id) ? prev.filter(i => i.id !== item.id) : [...prev, item]
    );
  };

  const saveManualOutfit = () => {
    if (!outfitBuilderItems.length || !outfitName.trim()) return;
    setOutfits(prev => [{ id: Date.now(), name: outfitName, items: outfitBuilderItems, note: outfitNote }, ...prev]);
    setOutfitBuilderItems([]);
    setOutfitName("");
    setOutfitNote("");
    showSuccess("💾 Outfit saved!");
  };

  const filtered = filterCat === "All" ? wardrobe : wardrobe.filter(i => i.category === filterCat);

  const tabStyle = (t) => ({
    flex: 1, padding: "9px 0", border: "none", borderRadius: 10,
    background: tab === t ? `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight}88)` : "transparent",
    color: tab === t ? COLORS.goldLight : COLORS.textDim,
    fontWeight: tab === t ? 600 : 400,
    fontSize: 11, cursor: "pointer",
    fontFamily: "'Nunito', sans-serif",
    letterSpacing: "0.06em",
    transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
    boxShadow: tab === t ? `0 2px 12px ${COLORS.green}44` : "none",
    borderTop: tab === t ? `1px solid ${COLORS.gold}44` : "1px solid transparent",
  });

  return (
    <div style={{
      minHeight: "100vh",
      background: COLORS.bg,
      fontFamily: "'Cormorant Garamond', serif",
      backgroundImage: `radial-gradient(ellipse at 20% 0%, #1a3a1a44 0%, transparent 60%), radial-gradient(ellipse at 80% 100%, #0f2a0f44 0%, transparent 60%)`,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Nunito:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input, textarea { font-family: 'Nunito', sans-serif; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #0a0f0a; }
        ::-webkit-scrollbar-thumb { background: #2a3d2a; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #c9a84c55; }
        .card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 14px; }
        button { transition: all 0.25s cubic-bezier(0.4,0,0.2,1) !important; }
        button:hover { opacity: 0.88; }
        * { -webkit-tap-highlight-color: transparent; }
      `}</style>

      {/* Header */}
      <div style={{
        background: `linear-gradient(180deg, ${COLORS.dark} 0%, ${COLORS.bgCard}ee 100%)`,
        padding: "20px 20px 16px",
        position: "sticky", top: 0, zIndex: 100,
        borderBottom: `1px solid ${COLORS.border}`,
        backdropFilter: "blur(12px)",
      }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.dark})`,
              border: `1px solid ${COLORS.gold}55`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, boxShadow: `0 0 12px ${COLORS.green}44`,
            }}>✦</div>
            <div>
              <div style={{ color: COLORS.goldLight, fontWeight: 600, fontSize: 20, letterSpacing: "0.08em", fontFamily: "'Cormorant Garamond', serif" }}>STYLEAI</div>
              <div style={{ color: COLORS.textDim, fontSize: 10, letterSpacing: "0.15em", fontFamily: "'Nunito', sans-serif" }}>YOUR AI WARDROBE</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
              <span style={{ background: `${COLORS.green}33`, color: COLORS.greenBright, borderRadius: 999, padding: "3px 10px", fontSize: 11, fontFamily: "'Nunito', sans-serif", border: `1px solid ${COLORS.green}44` }}>
                {wardrobe.length} items
              </span>
              <span style={{ background: `${COLORS.gold}18`, color: COLORS.gold, borderRadius: 999, padding: "3px 10px", fontSize: 11, fontFamily: "'Nunito', sans-serif", border: `1px solid ${COLORS.gold}33` }}>
                {outfits.length} outfits
              </span>
            </div>
          </div>
          <div style={{ display: "flex", background: `${COLORS.dark}cc`, borderRadius: 12, padding: 3, gap: 2, border: `1px solid ${COLORS.border}` }}>
            {[["wardrobe","Wardrobe"],["generate","AI Outfit"],["create","Build"],["saved","Saved"]].map(([t,l]) => (
              <button key={t} style={tabStyle(t)} onClick={() => setTab(t)}>{l}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {successMsg && (
        <div style={{
          position: "fixed", top: 88, left: "50%", transform: "translateX(-50%)",
          background: `linear-gradient(135deg, ${COLORS.bgCard}, ${COLORS.green}44)`,
          color: COLORS.goldLight, borderRadius: 999, padding: "10px 24px",
          fontWeight: 600, fontSize: 13, zIndex: 999,
          boxShadow: `0 8px 32px #00000088, 0 0 0 1px ${COLORS.gold}33`,
          animation: "toastIn 0.35s cubic-bezier(0.34,1.56,0.64,1)",
          fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.05em",
          backdropFilter: "blur(12px)",
        }}>
          {successMsg}
          <style>{`@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(-12px) scale(0.9)}to{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}}`}</style>
        </div>
      )}

      <div style={{ maxWidth: 520, margin: "0 auto", padding: "20px 16px 100px" }}>

        {/* ===== WARDROBE TAB ===== */}
        {tab === "wardrobe" && (
          <>
            {/* Upload */}
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleImageUpload} />
            <input ref={cameraRef} type="file" accept="image/*" capture="environment" style={{ display: "none" }} onChange={handleImageUpload} />

            {analyzing ? (
              <div style={{
                background: `linear-gradient(135deg, ${COLORS.bgCard}, ${COLORS.green}22)`,
                border: `1px solid ${COLORS.gold}44`,
                borderRadius: 16, padding: "24px", textAlign: "center", marginBottom: 20,
              }}>
                <LoadingDots />
                <div style={{ marginTop: 10, color: COLORS.gold, fontWeight: 400, fontSize: 14, fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.08em" }}>Identifying & removing background...</div>
              </div>
            ) : (
              <div style={{ marginBottom: 22 }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: COLORS.textDim, textAlign: "center", marginBottom: 12, letterSpacing: "0.18em", fontFamily: "'Nunito', sans-serif" }}>ADD TO WARDROBE</div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    onClick={() => cameraRef.current.click()}
                    style={{
                      flex: 1, padding: "18px 10px", borderRadius: 14,
                      background: `linear-gradient(160deg, ${COLORS.green}cc, ${COLORS.dark})`,
                      border: `1px solid ${COLORS.gold}44`, color: COLORS.text, cursor: "pointer",
                      display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                      boxShadow: `0 4px 20px ${COLORS.green}33`,
                    }}
                  >
                    <span style={{ fontSize: 24 }}>📷</span>
                    <span style={{ fontWeight: 600, fontSize: 13, fontFamily: "'Cormorant Garamond', serif", color: COLORS.goldLight, letterSpacing: "0.05em" }}>Take Photo</span>
                    <span style={{ fontSize: 10, color: COLORS.textDim, fontFamily: "'Nunito', sans-serif" }}>Open camera</span>
                  </button>
                  <button
                    onClick={() => fileRef.current.click()}
                    style={{
                      flex: 1, padding: "18px 10px", borderRadius: 14,
                      background: `linear-gradient(160deg, ${COLORS.bgCardHover}, ${COLORS.dark})`,
                      border: `1px solid ${COLORS.gold}44`, color: COLORS.text, cursor: "pointer",
                      display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                      boxShadow: `0 4px 20px #00000050`,
                    }}
                  >
                    <span style={{ fontSize: 24 }}>🖼️</span>
                    <span style={{ fontWeight: 600, fontSize: 13, fontFamily: "'Cormorant Garamond', serif", color: COLORS.goldLight, letterSpacing: "0.05em" }}>Photo Library</span>
                    <span style={{ fontSize: 10, color: COLORS.textDim, fontFamily: "'Nunito', sans-serif" }}>Choose existing</span>
                  </button>
                </div>
              </div>
            )}

            {/* Pending item preview */}
            {pendingItem && (
              <div style={{
                background: COLORS.bgCard, borderRadius: 16,
                border: `1px solid ${COLORS.gold}66`,
                boxShadow: `0 0 30px ${COLORS.gold}15, 0 8px 32px #00000080`,
                padding: 18, marginBottom: 20, position: "relative", overflow: "hidden",
              }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)` }} />
                <div style={{ fontWeight: 400, fontSize: 12, color: COLORS.gold, marginBottom: 12, letterSpacing: "0.12em", fontFamily: "'Nunito', sans-serif" }}>✦ ITEM IDENTIFIED</div>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ width: 72, height: 72, borderRadius: 10, overflow: "hidden", flexShrink: 0, background: COLORS.dark, border: `1px solid ${COLORS.border}` }}>
                    {pendingImage && <img src={pendingImage} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "4px" }} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <input
                      value={pendingItem.name}
                      onChange={e => setPendingItem(p => ({ ...p, name: e.target.value }))}
                      style={{
                        fontWeight: 600, fontSize: 15, color: COLORS.text,
                        border: "none", borderBottom: `1px solid ${COLORS.gold}55`,
                        background: "transparent", width: "100%", marginBottom: 8,
                        outline: "none", padding: "2px 0", fontFamily: "'Cormorant Garamond', serif",
                        letterSpacing: "0.03em",
                      }}
                    />
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      <Pill label={pendingItem.category} color={COLORS.gold} small />
                      <Pill label={pendingItem.color} color={COLORS.greenBright} small />
                      <Pill label={pendingItem.style} color={COLORS.goldDim} small />
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <button onClick={confirmAddItem} style={{
                    flex: 1, padding: "11px", borderRadius: 12, border: `1px solid ${COLORS.gold}55`,
                    background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.dark})`,
                    color: COLORS.goldLight, fontWeight: 600, fontSize: 13, cursor: "pointer",
                    fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.06em",
                    boxShadow: `0 4px 16px ${COLORS.green}33`,
                  }}>Add to Wardrobe</button>
                  <button onClick={() => { setPendingItem(null); setPendingImage(null); }} style={{
                    padding: "11px 16px", borderRadius: 12, border: `1px solid ${COLORS.border}`,
                    background: "transparent", color: COLORS.textMuted, fontWeight: 400, fontSize: 13, cursor: "pointer",
                    fontFamily: "'Nunito', sans-serif",
                  }}>Cancel</button>
                </div>
              </div>
            )}

            {/* Filter */}
            {wardrobe.length > 0 && (
              <div style={{ display: "flex", gap: 6, overflowX: "auto", marginBottom: 16, paddingBottom: 4 }}>
                {["All", ...CATEGORIES].map((cat) => (
                  <Pill
                    key={cat}
                    label={cat === "All" ? "All" : cat.split(" ").slice(1).join(" ")}
                    color={cat === filterCat ? COLORS.gold : COLORS.textDim}
                    onClick={() => setFilterCat(cat)}
                  />
                ))}
              </div>
            )}

            {wardrobe.length === 0 && !pendingItem && (
              <div style={{ textAlign: "center", padding: "60px 0", color: COLORS.textDim }}>
                <div style={{ fontSize: 44, marginBottom: 12, filter: "grayscale(0.5)" }}>✦</div>
                <div style={{ fontWeight: 400, fontSize: 18, color: COLORS.textMuted, fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.05em" }}>Your wardrobe awaits</div>
                <div style={{ fontSize: 12, marginTop: 6, color: COLORS.textDim, fontFamily: "'Nunito', sans-serif", letterSpacing: "0.08em" }}>ADD YOUR FIRST PIECE ABOVE</div>
              </div>
            )}

            <div className="card-grid">
              {filtered.map(item => (
                <ClothingCard key={item.id} item={item} onRemove={removeItem} />
              ))}
            </div>
          </>
        )}

        {/* ===== GENERATE TAB ===== */}
        {tab === "generate" && (
          <>
            {/* Header */}
            <div style={{
              background: `linear-gradient(160deg, ${COLORS.green}44, ${COLORS.dark})`,
              borderRadius: 16, padding: "22px 20px 20px", marginBottom: 18,
              border: `1px solid ${COLORS.gold}33`, position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: `linear-gradient(90deg, transparent, ${COLORS.gold}88, transparent)` }} />
              <div style={{ fontSize: 28, marginBottom: 6 }}>✦</div>
              <div style={{ fontWeight: 600, fontSize: 20, color: COLORS.goldLight, fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.06em" }}>AI Outfit Curator</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4, fontFamily: "'Nunito', sans-serif", letterSpacing: "0.05em" }}>
                {wardrobe.length < 2 ? "Add at least 2 items first" : `Curating from your ${wardrobe.length} pieces`}
              </div>
            </div>

            {/* Season picker */}
            <div style={{ background: COLORS.bgCard, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: 16, marginBottom: 10 }}>
              <div style={{ fontWeight: 400, fontSize: 11, color: COLORS.textDim, marginBottom: 10, letterSpacing: "0.12em", fontFamily: "'Nunito', sans-serif" }}>SEASON</div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {[["🌸","Spring"],["☀️","Summer"],["🍂","Fall"],["❄️","Winter"],["✦","Any"]].map(([emoji, s]) => (
                  <button key={s} onClick={() => setGenSeason(s)} style={{
                    padding: "7px 13px", borderRadius: 10,
                    border: `1px solid ${genSeason === s ? COLORS.gold : COLORS.border}`,
                    background: genSeason === s ? `${COLORS.gold}18` : "transparent",
                    color: genSeason === s ? COLORS.goldLight : COLORS.textMuted,
                    fontWeight: genSeason === s ? 600 : 400, fontSize: 12, cursor: "pointer",
                    fontFamily: "'Nunito', sans-serif", transition: "all 0.25s ease",
                  }}>{emoji} {s}</button>
                ))}
              </div>
            </div>

            {/* Occasion picker */}
            <div style={{ background: COLORS.bgCard, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: 16, marginBottom: 10 }}>
              <div style={{ fontWeight: 400, fontSize: 11, color: COLORS.textDim, marginBottom: 10, letterSpacing: "0.12em", fontFamily: "'Nunito', sans-serif" }}>OCCASION</div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {[["😎","Casual"],["💼","Work"],["🥂","Night Out"],["🏃","Sporty"],["💐","Date"],["✈️","Travel"],["🎓","Formal"]].map(([emoji, o]) => (
                  <button key={o} onClick={() => setGenOccasion(o)} style={{
                    padding: "7px 13px", borderRadius: 10,
                    border: `1px solid ${genOccasion === o ? COLORS.greenBright : COLORS.border}`,
                    background: genOccasion === o ? `${COLORS.greenBright}22` : "transparent",
                    color: genOccasion === o ? COLORS.greenBright : COLORS.textMuted,
                    fontWeight: genOccasion === o ? 600 : 400, fontSize: 12, cursor: "pointer",
                    fontFamily: "'Nunito', sans-serif", transition: "all 0.25s ease",
                  }}>{emoji} {o}</button>
                ))}
              </div>
            </div>

            {/* Must-include picker */}
            {wardrobe.length > 0 && (
              <div style={{ background: COLORS.bgCard, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: 16, marginBottom: 18 }}>
                <div style={{ fontWeight: 400, fontSize: 11, color: COLORS.textDim, marginBottom: 4, letterSpacing: "0.12em", fontFamily: "'Nunito', sans-serif" }}>MUST INCLUDE <span style={{ color: COLORS.textDim, opacity: 0.6 }}>(OPTIONAL)</span></div>
                <div style={{ fontSize: 11, color: COLORS.textDim, marginBottom: 10, fontFamily: "'Nunito', sans-serif" }}>Tap a piece to lock it in</div>
                <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
                  <div onClick={() => setGenMustId("")} style={{
                    flexShrink: 0, width: 54, height: 54, borderRadius: 10,
                    border: `1px solid ${!genMustId ? COLORS.gold : COLORS.border}`,
                    background: !genMustId ? `${COLORS.gold}18` : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 16, cursor: "pointer", color: COLORS.textDim,
                    transition: "all 0.25s ease",
                  }}>✕</div>
                  {wardrobe.map(item => (
                    <div key={item.id} onClick={() => setGenMustId(item.id === genMustId ? "" : item.id)} style={{
                      flexShrink: 0, width: 54, height: 54, borderRadius: 10,
                      border: `1px solid ${genMustId === item.id ? COLORS.gold : COLORS.border}`,
                      boxShadow: genMustId === item.id ? `0 0 12px ${COLORS.gold}33` : "none",
                      overflow: "hidden", background: COLORS.dark, cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                      transition: "all 0.25s ease",
                    }}>
                      {item.image ? <img src={item.image} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "2px" }} /> : item.emoji}
                    </div>
                  ))}
                </div>
                {genMustId && (
                  <div style={{ marginTop: 8, fontSize: 11, color: COLORS.gold, fontFamily: "'Nunito', sans-serif", letterSpacing: "0.05em" }}>
                    ✦ {wardrobe.find(i => i.id === genMustId)?.name}
                  </div>
                )}
              </div>
            )}

            {/* Generate button */}
            <button
              onClick={() => generateOutfit({ season: genSeason || "Any", occasion: genOccasion || "Casual", mustIncludeId: genMustId })}
              disabled={wardrobe.length < 2 || aiLoading}
              style={{
                width: "100%", padding: "15px", borderRadius: 13,
                border: `1px solid ${wardrobe.length < 2 ? COLORS.border : COLORS.gold + "66"}`,
                background: wardrobe.length < 2 ? COLORS.bgCard : `linear-gradient(135deg, ${COLORS.green}cc, ${COLORS.dark} 60%, ${COLORS.green}44)`,
                color: wardrobe.length < 2 ? COLORS.textDim : COLORS.goldLight,
                fontWeight: 600, fontSize: 15, cursor: wardrobe.length < 2 ? "not-allowed" : "pointer",
                marginBottom: 20, fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.1em",
                boxShadow: wardrobe.length < 2 ? "none" : `0 4px 24px ${COLORS.green}44`,
                transition: "all 0.3s ease",
              }}
            >
              {aiLoading
                ? <><LoadingDots />&nbsp; {genStep === "searching" ? "Searching style references..." : "Curating your outfit..."}</>
                : "✦ Generate Outfit"}
            </button>

            {/* Result */}
            {aiOutfit && (
              <div style={{ background: COLORS.bgCard, borderRadius: 16, border: `1px solid ${COLORS.gold}44`, padding: 20, marginBottom: 20, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)` }} />
                <div style={{ fontWeight: 600, fontSize: 18, color: COLORS.goldLight, marginBottom: 6, fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.05em" }}>✦ {aiOutfit.outfitName}</div>
                {aiOutfit.styleReason && (
                  <div style={{ background: `${COLORS.green}22`, border: `1px solid ${COLORS.greenBright}44`, borderRadius: 8, padding: "7px 11px", fontSize: 12, color: COLORS.greenBright, marginBottom: 8, fontFamily: "'Nunito', sans-serif" }}>
                    ✓ {aiOutfit.styleReason}
                  </div>
                )}
                {aiOutfit.tip && <div style={{ color: COLORS.textMuted, fontSize: 12, marginBottom: 14, fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}>"{aiOutfit.tip}"</div>}
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
                  {aiOutfit.items.map(item => (
                    <div key={item.id} style={{ textAlign: "center" }}>
                      <div style={{ width: 66, height: 66, borderRadius: 12, overflow: "hidden",
                        background: item.image ? "transparent" : COLORS.dark,
                        backgroundImage: item.image ? "linear-gradient(45deg, #1a2a1a 25%, transparent 25%), linear-gradient(-45deg, #1a2a1a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1a2a1a 75%), linear-gradient(-45deg, transparent 75%, #1a2a1a 75%)" : "none",
                        backgroundSize: "8px 8px", backgroundPosition: "0 0, 0 4px, 4px -4px, -4px 0px",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, border: `1px solid ${COLORS.border}` }}>
                        {item.image ? <img src={item.image} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "3px" }} /> : item.emoji}
                      </div>
                      <div style={{ fontSize: 10, color: COLORS.textDim, marginTop: 4, maxWidth: 66, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: "'Nunito', sans-serif" }}>{item.name}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={saveAiOutfit} style={{
                    flex: 1, padding: "11px", borderRadius: 11, border: `1px solid ${COLORS.gold}55`,
                    background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.dark})`,
                    color: COLORS.goldLight, fontWeight: 600, fontSize: 13, cursor: "pointer",
                    fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.06em",
                  }}>Save Outfit</button>
                  <button onClick={() => generateOutfit({ season: genSeason || "Any", occasion: genOccasion || "Casual", mustIncludeId: genMustId })} style={{
                    padding: "11px 16px", borderRadius: 11, border: `1px solid ${COLORS.border}`,
                    background: "transparent", color: COLORS.textMuted, fontWeight: 400, fontSize: 13, cursor: "pointer",
                    fontFamily: "'Nunito', sans-serif",
                  }}>Retry</button>
                </div>
              </div>
            )}
          </>
        )}

        {/* ===== CREATE TAB ===== */}
        {tab === "create" && (
          <>
            <div style={{ background: COLORS.bgCard, borderRadius: 14, border: `1px solid ${COLORS.border}`, padding: 18, marginBottom: 14, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: `linear-gradient(90deg, transparent, ${COLORS.gold}55, transparent)` }} />
              <div style={{ fontWeight: 400, fontSize: 11, color: COLORS.textDim, marginBottom: 12, letterSpacing: "0.14em", fontFamily: "'Nunito', sans-serif" }}>BUILD AN OUTFIT</div>
              <input
                value={outfitName}
                onChange={e => setOutfitName(e.target.value)}
                placeholder="Give your outfit a name..."
                style={{
                  width: "100%", padding: "10px 0", borderRadius: 0,
                  border: "none", borderBottom: `1px solid ${outfitName ? COLORS.gold + "88" : COLORS.border}`,
                  outline: "none", fontSize: 15, fontWeight: 500, color: COLORS.text,
                  background: "transparent", marginBottom: 12,
                  fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.04em",
                  transition: "border-color 0.3s ease",
                }}
              />
              <textarea
                value={outfitNote}
                onChange={e => setOutfitNote(e.target.value)}
                placeholder="Notes or occasion..."
                rows={2}
                style={{
                  width: "100%", padding: "8px 0", borderRadius: 0,
                  border: "none", borderBottom: `1px solid ${COLORS.border}`,
                  outline: "none", resize: "none", fontSize: 12,
                  color: COLORS.textMuted, background: "transparent",
                  fontFamily: "'Nunito', sans-serif",
                }}
              />
            </div>

            {outfitBuilderItems.length > 0 && (
              <div style={{ background: `${COLORS.gold}0c`, borderRadius: 14, padding: 14, marginBottom: 14, border: `1px solid ${COLORS.gold}33` }}>
                <div style={{ fontWeight: 400, fontSize: 11, color: COLORS.gold, marginBottom: 10, letterSpacing: "0.1em", fontFamily: "'Nunito', sans-serif" }}>SELECTED ({outfitBuilderItems.length})</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {outfitBuilderItems.map(item => (
                    <div key={item.id} style={{ width: 50, height: 50, borderRadius: 10, overflow: "hidden", background: COLORS.dark, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, border: `1px solid ${COLORS.gold}33` }}>
                      {item.image ? <img src={item.image} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "2px" }} /> : item.emoji}
                    </div>
                  ))}
                </div>
                <button
                  onClick={saveManualOutfit}
                  disabled={!outfitName.trim()}
                  style={{
                    marginTop: 12, width: "100%", padding: "11px", borderRadius: 11,
                    border: `1px solid ${outfitName.trim() ? COLORS.gold + "55" : COLORS.border}`,
                    background: outfitName.trim() ? `linear-gradient(135deg, ${COLORS.green}, ${COLORS.dark})` : "transparent",
                    color: outfitName.trim() ? COLORS.goldLight : COLORS.textDim,
                    fontWeight: 600, fontSize: 13, cursor: outfitName.trim() ? "pointer" : "not-allowed",
                    fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.08em",
                  }}
                >Save Outfit</button>
              </div>
            )}

            {wardrobe.length === 0 ? (
              <div style={{ textAlign: "center", color: COLORS.textDim, padding: 40 }}>
                <div style={{ fontSize: 32, color: COLORS.textDim, marginBottom: 10 }}>✦</div>
                <div style={{ fontWeight: 400, fontSize: 16, color: COLORS.textMuted, fontFamily: "'Cormorant Garamond', serif" }}>No pieces yet</div>
                <div style={{ fontSize: 11, marginTop: 4, letterSpacing: "0.1em", fontFamily: "'Nunito', sans-serif" }}>ADD CLOTHES IN WARDROBE FIRST</div>
              </div>
            ) : (
              <>
                <div style={{ fontWeight: 400, fontSize: 10, color: COLORS.textDim, marginBottom: 12, letterSpacing: "0.14em", fontFamily: "'Nunito', sans-serif" }}>TAP PIECES TO ADD TO OUTFIT</div>
                <div className="card-grid">
                  {wardrobe.map(item => (
                    <ClothingCard
                      key={item.id}
                      item={item}
                      selected={!!outfitBuilderItems.find(i => i.id === item.id)}
                      onSelect={toggleOutfitItem}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* ===== SAVED TAB ===== */}
        {tab === "saved" && (
          <>
            {outfits.length === 0 ? (
              <div style={{ textAlign: "center", color: COLORS.textDim, padding: 50 }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>✦</div>
                <div style={{ fontWeight: 400, fontSize: 18, color: COLORS.textMuted, fontFamily: "'Cormorant Garamond', serif" }}>No saved outfits yet</div>
                <div style={{ fontSize: 11, marginTop: 6, letterSpacing: "0.12em", fontFamily: "'Nunito', sans-serif" }}>GENERATE OR BUILD TO SAVE</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {outfits.map(outfit => (
                  <OutfitCard key={outfit.id} outfit={outfit} onDelete={(id) => setOutfits(prev => prev.filter(o => o.id !== id))} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
