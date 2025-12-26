
import Image from "next/image";
import { Apartment } from "@/lib/store";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge"; // Мы пока не установили Badge, заменим на div c классами или установим.
import { Button } from "@/components/ui/button";
import { MapPin, Maximize, Home } from "lucide-react";

interface ApartmentCardProps {
  apartment: Apartment;
  onView?: (apartment: Apartment) => void;
}

export function ApartmentCard({ apartment, onView }: ApartmentCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-64 w-full">
        <Image
          src={apartment.imageUrl}
          alt={apartment.title}
          fill
          className="object-cover"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-primary shadow-sm">
          {formatPrice(apartment.price)}
        </div>
      </div>
      <CardHeader className="pb-2">
        <h3 className="text-xl font-bold truncate">{apartment.title}</h3>
        <div className="flex items-center text-muted-foreground text-sm">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="truncate">{apartment.address}</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center text-sm py-2 border-y border-border">
          <div className="flex items-center gap-1">
            <Home className="w-4 h-4 text-muted-foreground" />
            <span>{apartment.rooms === 0 ? 'Студия' : `${apartment.rooms}-комн.`}</span>
          </div>
          <div className="flex items-center gap-1">
            <Maximize className="w-4 h-4 text-muted-foreground" />
            <span>{apartment.area} м²</span>
          </div>
          <div className="text-muted-foreground">
            {apartment.floor}/{apartment.totalFloors} эт.
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground line-clamp-2 h-10">
          {apartment.description}
        </p>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={() => onView?.(apartment)}>
          Подробнее
        </Button>
      </CardFooter>
    </Card>
  );
}

