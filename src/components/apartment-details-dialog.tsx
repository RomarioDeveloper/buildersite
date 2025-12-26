
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Apartment } from "@/lib/store";
import Image from "next/image";
import { Badge } from "@/components/ui/badge"; // Все-таки придется убрать или заменить Badge, так как я его не ставил. Заменю на span.
import { Button } from "@/components/ui/button";
import { MapPin, Maximize, Home, LayoutTemplate, Building } from "lucide-react";

interface ApartmentDetailsDialogProps {
  apartment: Apartment | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ApartmentDetailsDialog({
  apartment,
  open,
  onOpenChange,
}: ApartmentDetailsDialogProps) {
  if (!apartment) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0">
        <div className="relative h-64 w-full md:h-80">
          <Image
            src={apartment.imageUrl}
            alt={apartment.title}
            fill
            className="object-cover"
          />
        </div>
        
        <div className="p-6 space-y-6">
          <DialogHeader>
            <div className="flex justify-between items-start flex-wrap gap-4">
              <div>
                <DialogTitle className="text-2xl font-bold mb-2">
                  {apartment.title}
                </DialogTitle>
                <DialogDescription className="flex items-center text-base">
                  <MapPin className="w-4 h-4 mr-1 text-muted-foreground" />
                  {apartment.address}
                </DialogDescription>
              </div>
              <div className="text-2xl font-bold text-primary">
                {formatPrice(apartment.price)}
              </div>
            </div>
          </DialogHeader>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg">
            <div className="flex flex-col items-center p-2 text-center">
              <Home className="w-5 h-5 mb-1 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Комнаты</span>
              <span className="font-semibold">
                {apartment.rooms === 0 ? 'Студия' : apartment.rooms}
              </span>
            </div>
            <div className="flex flex-col items-center p-2 text-center">
              <Maximize className="w-5 h-5 mb-1 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Площадь</span>
              <span className="font-semibold">{apartment.area} м²</span>
            </div>
            <div className="flex flex-col items-center p-2 text-center">
              <LayoutTemplate className="w-5 h-5 mb-1 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Этаж</span>
              <span className="font-semibold">{apartment.floor} из {apartment.totalFloors}</span>
            </div>
            <div className="flex flex-col items-center p-2 text-center">
              <Building className="w-5 h-5 mb-1 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">ID</span>
              <span className="font-semibold text-xs">{apartment.id}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-lg">Описание</h4>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {apartment.description}
            </p>
          </div>

          <div className="pt-4 flex justify-end">
            <Button size="lg" onClick={() => alert('Заявка отправлена! (демо)')}>
              Забронировать просмотр
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

