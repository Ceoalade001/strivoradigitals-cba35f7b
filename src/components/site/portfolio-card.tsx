import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { PortfolioItem } from "@/lib/site-content";

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <article className="portfolio-card">
      <div className={cn("portfolio-media", item.orientation === "portrait" && "portfolio-media-portrait")}>
        <img src={item.image} alt={item.alt} loading="lazy" />
        <span className="portfolio-index">SAMPLE / {item.number}</span>
      </div>
      <div className="portfolio-card-copy">
        <p className="portfolio-category">{item.category}</p>
        <h3>{item.title}</h3>
        <p className="portfolio-description">{item.description}</p>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="sample-button">
              View sample <ArrowUpRight aria-hidden="true" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sample-dialog">
            <DialogHeader>
              <DialogTitle>{item.title}</DialogTitle>
              <DialogDescription>{item.category} · Sample demonstration</DialogDescription>
            </DialogHeader>
            {item.video ? (
              <video
                className="sample-dialog-video"
                controls
                playsInline
                preload="metadata"
                poster={item.image}
                aria-label={`${item.title} video preview`}
              >
                <source src={item.video} type="video/mp4" />
                Your browser does not support video playback.
              </video>
            ) : (
              <img className="sample-dialog-image" src={item.image} alt={item.alt} />
            )}
            <p className="sample-dialog-caption">{item.description}</p>
          </DialogContent>
        </Dialog>
      </div>
    </article>
  );
}