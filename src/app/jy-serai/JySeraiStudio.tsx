"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { jySeraiConfig } from "@/content/jyserai.config";
import { site } from "@/content/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type FormatId = (typeof jySeraiConfig.formats)[number]["id"];
type Transform = { scale: number; offsetX: number; offsetY: number; rotate: number };

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Compress to max 2000px long edge and return a data URL (photo never leaves the browser). */
async function compressImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const max = 2000;
    const longest = Math.max(img.width, img.height);
    if (longest <= max) return img;
    const ratio = max / longest;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * ratio);
    canvas.height = Math.round(img.height * ratio);
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const out = await loadImage(canvas.toDataURL("image/jpeg", 0.9));
    return out;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fitFontSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  fontFamily: string,
  maxWidth: number,
  start: number,
  min: number
) {
  let size = start;
  while (size > min) {
    ctx.font = `700 ${size}px ${fontFamily}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

function drawDNA(ctx: CanvasRenderingContext2D, x: number, y: number, h: number) {
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 3;
  const strand = (phase: number, color: string) => {
    ctx.strokeStyle = color;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const yy = y + (h * i) / 100;
      const xx = x + Math.sin((i / 100) * Math.PI * 6 + phase) * 45;
      if (i === 0) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
  };
  strand(0, "#8CC4E0");
  strand(Math.PI, "#8CC4E0");
  for (let i = 0; i < 18; i++) {
    const yy = y + (h * i) / 18;
    const x1 = x + Math.sin((i / 18) * Math.PI * 6) * 45;
    const x2 = x + Math.sin((i / 18) * Math.PI * 6 + Math.PI) * 45;
    ctx.strokeStyle = "#8CC4E0";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, yy);
    ctx.lineTo(x2, yy);
    ctx.stroke();
  }
  ctx.restore();
}

export function JySeraiStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });
  const logosRef = useRef<{ ensbba: HTMLImageElement | null; bsfe: HTMLImageElement | null }>({
    ensbba: null,
    bsfe: null,
  });

  const [formatId, setFormatId] = useState<FormatId>("square");
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [transform, setTransform] = useState<Transform>({ scale: 1, offsetX: 0, offsetY: 0, rotate: 0 });
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [role, setRole] = useState("Participant(e)");
  const [note, setNote] = useState("");

  const format = jySeraiConfig.formats.find((f) => f.id === formatId)!;
  const fullName = `${prenom} ${nom}`.trim();
  const displayName = fullName || "TON NOM ICI";

  useEffect(() => {
    let alive = true;
    Promise.all([
      loadImage("/logos/ensbba_logo.png").catch(() => null),
      loadImage("/logos/bsfe_ensbba.png").catch(() => null),
    ]).then(([a, b]) => {
      if (!alive) return;
      logosRef.current = { ensbba: a, bsfe: b };
    });
    return () => { alive = false; };
  }, []);

  const draw = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = format.width;
    canvas.height = format.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = format.width;
    const H = format.height;
    const isStory = formatId === "story";

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#1E3A6B");
    grad.addColorStop(1, "#1423D6");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Organic halo
    const halo = ctx.createRadialGradient(W * 0.85, H * 0.8, 0, W * 0.85, H * 0.8, W * 0.7);
    halo.addColorStop(0, "rgba(58,156,85,0.35)");
    halo.addColorStop(1, "rgba(58,156,85,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, H);

    // DNA
    drawDNA(ctx, W * 0.92, H * 0.05, H * 0.9);

    // Top band / logos
    const pad = isStory ? 90 : 56;
    const logoSize = isStory ? 120 : 84;
    const logos = logosRef.current;
    const drawLogoPill = (img: HTMLImageElement | null, x: number) => {
      const y = pad;
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      roundRectPath(ctx, x - 6, y - 6, logoSize + 12, logoSize + 12, 20);
      ctx.fill();
      if (img) ctx.drawImage(img, x, y, logoSize, logoSize);
      ctx.restore();
    };
    if (logos.ensbba) drawLogoPill(logos.ensbba, pad);
    if (logos.bsfe) drawLogoPill(logos.bsfe, pad + logoSize + 24);

    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = `500 ${isStory ? 30 : 24}px Inter, sans-serif`;
    ctx.textAlign = "right";
    ctx.fillText("1re édition · ENSBBA Dassa-Zoumè", W - pad, pad + logoSize / 2);

    // Photo frame
    const frameW = isStory ? W - pad * 2 : Math.round(W * 0.54);
    const frameH = isStory ? Math.round(H * 0.48) : frameW;
    const frameX = isStory ? pad : Math.round(W * 0.08);
    const frameY = isStory ? pad + logoSize + 60 : Math.round(H * 0.22);
    const radius = isStory ? 48 : 40;

    ctx.fillStyle = "rgba(255,255,255,0.12)";
    roundRectPath(ctx, frameX, frameY, frameW, frameH, radius);
    ctx.fill();

    if (photo) {
      ctx.save();
      roundRectPath(ctx, frameX, frameY, frameW, frameH, radius);
      ctx.clip();
      ctx.translate(frameX + frameW / 2 + transform.offsetX, frameY + frameH / 2 + transform.offsetY);
      ctx.rotate((transform.rotate * Math.PI) / 180);
      const baseScale = Math.max(frameW / photo.width, frameH / photo.height);
      const s = baseScale * transform.scale;
      ctx.drawImage(photo, (-photo.width * s) / 2, (-photo.height * s) / 2, photo.width * s, photo.height * s);
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 12]);
      roundRectPath(ctx, frameX, frameY, frameW, frameH, radius);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.font = `500 ${isStory ? 34 : 26}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("Ajoute ta photo", frameX + frameW / 2, frameY + frameH / 2);
      ctx.restore();
    }

    // Green border
    ctx.strokeStyle = "#139B1B";
    ctx.lineWidth = isStory ? 10 : 8;
    roundRectPath(ctx, frameX, frameY, frameW, frameH, radius);
    ctx.stroke();

    // Text area
    const textX = isStory ? W / 2 : Math.round(W * 0.68);
    const textY = isStory ? frameY + frameH + (isStory ? 130 : 90) : frameY + frameH / 2 - 40;
    ctx.textAlign = isStory ? "center" : "left";
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.font = `500 ${isStory ? 30 : 24}px Inter, sans-serif`;
    ctx.fillText("J'y serai à la", textX, textY - 70);
    ctx.fillStyle = "#8CC4E0";
    ctx.font = `700 ${isStory ? 36 : 28}px Poppins, sans-serif`;
    ctx.fillText("JEB 2027", textX, textY - 30);

    const maxName = isStory ? W - pad * 2 : W * 0.3;
    const nameSize = fitFontSize(ctx, displayName, "Poppins, sans-serif", maxName, isStory ? 72 : 56, 26);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 ${nameSize}px Poppins, sans-serif`;
    ctx.fillText(displayName, textX, textY + 46);

    ctx.fillStyle = "#8CC4E0";
    ctx.font = `500 ${isStory ? 32 : 26}px Inter, sans-serif`;
    ctx.fillText(role, textX, textY + 92);

    if (note.trim()) {
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.font = `400 ${isStory ? 26 : 20}px Inter, sans-serif`;
      ctx.fillText(note.slice(0, 80), textX, textY + 140);
    }

    // Bottom banner
    const bannerY = H - (isStory ? 190 : 120);
    const bannerH = isStory ? 130 : 88;
    ctx.fillStyle = "rgba(255,255,255,0.1)";
    roundRectPath(ctx, pad, bannerY, W - pad * 2, bannerH, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `700 ${isStory ? 46 : 34}px Poppins, sans-serif`;
    ctx.fillText("J'Y SERAI · JEB 2027", W / 2, bannerY + bannerH / 2 + 2);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.font = `500 ${isStory ? 26 : 20}px Inter, sans-serif`;
    ctx.fillText("5 & 6 février 2027 · ENSBBA Dassa-Zoumè (Bénin)", W / 2, bannerY + bannerH / 2 + (isStory ? 42 : 30));

    ctx.fillStyle = "rgba(140,196,224,0.9)";
    ctx.font = `500 ${isStory ? 24 : 18}px Inter, sans-serif`;
    ctx.fillText("#JEB2027  #JySerai  #ENSBBA  #Biotechnologie", W / 2, H - (isStory ? 34 : 20));
  }, [format, formatId, photo, transform, displayName, role, note]);

  useEffect(() => {
    void draw();
  }, [draw]);

  useEffect(() => {
    document.fonts?.ready.then(() => void draw());
  }, [draw]);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = await compressImage(file).catch(() => null);
    if (img) {
      setPhoto(img);
      setTransform({ scale: 1, offsetX: 0, offsetY: 0, rotate: 0 });
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!photo) return;
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active || !photo) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    // convert pointer px to output px
    const rect = e.currentTarget.getBoundingClientRect();
    const fx = (format.width / rect.width) * dx;
    const fy = (format.height / rect.height) * dy;
    setTransform((t) => ({ ...t, offsetX: t.offsetX + fx, offsetY: t.offsetY + fy }));
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
  };
  const onPointerUp = () => { dragRef.current.active = false; };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const safe = displayName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "mon-affiche";
      a.download = `jeb2027-jyserai-${safe}-${format.width}x${format.height}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const text = `J'y serai à la JEB 2027 ! ${displayName} — ${role}. 5 & 6 février 2027, ENSBBA Dassa-Zoumè. #JEB2027 #JySerai ${jySeraiConfig.hashtags}`;
    if (navigator.share && navigator.canShare) {
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/png"));
      if (blob) {
        const file = new File([blob], "jeb2027-jyserai.png", { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ title: "J'y serai — JEB 2027", text, files: [file] });
            return;
          } catch { /* user cancelled */ }
        }
      }
      try {
        await navigator.share({ title: "J'y serai — JEB 2027", text });
        return;
      } catch { /* user cancelled */ }
    }
    window.open(buildWhatsAppLink(site.contacts.whatsapp[0].number, text), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section-pad bg-white">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] items-start">
          {/* Controls */}
          <div className="space-y-6">
            <div className="card p-6 md:p-8">
              <h2 className="font-heading text-2xl font-bold text-marine">Personnalise ton affiche</h2>
              <p className="mt-2 text-sm text-gris leading-relaxed">
                Tout se passe dans ton navigateur. Ta photo n'est jamais envoyée sur un serveur.
              </p>

              <div className="mt-6 space-y-5">
                {/* Photo */}
                <div>
                  <p className="label">1. Ta photo</p>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={onFile}
                    aria-label="Importer une photo"
                  />
                  <button
                    type="button"
                    className="btn btn-secondary !w-full"
                    onClick={() => fileRef.current?.click()}
                  >
                    {photo ? "Changer la photo" : "Importer une photo"}
                  </button>
                  <p className="helper">Galerie ou appareil photo. Compression automatique (2000 px max).</p>
                </div>

                {/* Ajustements */}
                <div>
                  <p className="label">2. Zoom et position</p>
                  <div className="space-y-3 rounded-xl bg-ciel p-4">
                    <label className="block">
                      <span className="text-xs font-medium text-marine">Zoom</span>
                      <input
                        type="range"
                        min="1"
                        max="3"
                        step="0.01"
                        value={transform.scale}
                        onChange={(e) => setTransform((t) => ({ ...t, scale: Number(e.target.value) }))}
                        className="w-full accent-royal"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-medium text-marine">Rotation</span>
                      <input
                        type="range"
                        min="-20"
                        max="20"
                        step="1"
                        value={transform.rotate}
                        onChange={(e) => setTransform((t) => ({ ...t, rotate: Number(e.target.value) }))}
                        className="w-full accent-royal"
                      />
                    </label>
                    <p className="text-xs text-gris">
                      Tu peux aussi glisser la photo directement sur l'aperçu pour la déplacer.
                    </p>
                    <button
                      type="button"
                      className="text-xs font-semibold text-royal hover:underline underline-offset-2"
                      onClick={() => setTransform({ scale: 1, offsetX: 0, offsetY: 0, rotate: 0 })}
                    >
                      Réinitialiser le cadrage
                    </button>
                  </div>
                </div>

                {/* Identité */}
                <div>
                  <p className="label">3. Ton identité</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="label !text-xs" htmlFor="prenom-jy">Prénom</label>
                      <input id="prenom-jy" className="input !py-2.5" maxLength={jySeraiConfig.maxNameLength} value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder="Ex. Aïcha" />
                    </div>
                    <div>
                      <label className="label !text-xs" htmlFor="nom-jy">Nom</label>
                      <input id="nom-jy" className="input !py-2.5" maxLength={jySeraiConfig.maxNameLength} value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Ex. K. DOSSA" />
                    </div>
                  </div>
                  <p className="helper">{fullName.length}/{jySeraiConfig.maxNameLength} caractères — la taille s'adapte automatiquement.</p>
                  <div className="mt-3">
                    <label className="label !text-xs" htmlFor="role-jy">Rôle / filière / établissement</label>
                    <input id="role-jy" className="input !py-2.5" value={role} onChange={(e) => setRole(e.target.value.slice(0, 60))} placeholder="Participant(e), Étudiant(e) ENSBBA, Partenaire..." />
                  </div>
                  <div className="mt-3">
                    <label className="label !text-xs" htmlFor="note-jy">Petit mot (optionnel)</label>
                    <input id="note-jy" className="input !py-2.5" value={note} onChange={(e) => setNote(e.target.value.slice(0, 80))} placeholder="Ex. Fière d'être biotechnologue !" />
                  </div>
                </div>

                {/* Format */}
                <div>
                  <p className="label">4. Format</p>
                  <div className="grid grid-cols-2 gap-3">
                    {jySeraiConfig.formats.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFormatId(f.id)}
                        className={`rounded-xl border-2 p-3 text-left transition ${formatId === f.id ? "border-royal bg-ciel" : "border-trait hover:border-acier"}`}
                      >
                        <p className="font-heading font-semibold text-marine text-sm">{f.label}</p>
                        <p className="text-xs text-gris">{f.width} × {f.height}</p>
                        <p className="text-[11px] text-acier mt-1">{f.hint}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Template info */}
            <div className="rounded-2xl bg-ciel border border-trait p-5">
              <p className="font-heading font-semibold text-marine text-sm">Gabarit : Officiel (provisoire)</p>
              <p className="mt-1 text-xs text-gris">
                L'affiche officielle « J'y serai » sera disponible prochainement. Le gabarit se remplace ensuite
                sans modifier le code, via <code className="font-mono text-[11px] bg-white px-1 rounded">/content/jyserai.config.ts</code>.
              </p>
            </div>
          </div>

          {/* Preview + actions */}
          <div className="lg:sticky lg:top-24">
            <div className="card p-5 md:p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <p className="font-heading font-semibold text-marine">Aperçu en direct</p>
                <span className="tag">{format.width} × {format.height}</span>
              </div>
              <div className="mx-auto max-w-[420px]">
                <canvas
                  ref={canvasRef}
                  className="w-full h-auto rounded-xl border border-trait shadow-soft touch-none cursor-grab active:cursor-grabbing"
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  aria-label={`Aperçu de ton affiche J'y serai, ${format.label} ${format.width} par ${format.height}`}
                  role="img"
                />
              </div>
              <div className="mt-5 flex flex-col gap-3">
                <button type="button" onClick={handleDownload} className="btn btn-primary !w-full">
                  Télécharger mon affiche (PNG)
                </button>
                <button type="button" onClick={handleShare} className="btn btn-whatsapp !w-full">
                  Partager (WhatsApp / réseaux)
                </button>
                <p className="text-center text-[13px] text-gris">
                  La photo reste sur ton appareil : aucun envoi sur un serveur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}




