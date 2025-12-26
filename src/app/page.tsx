
'use client';

import { useEffect, useState } from 'react';
import { Apartment, getApartments } from '@/lib/store';
import { ApartmentCard } from '@/components/apartment-card';
import { ApartmentDetailsDialog } from '@/components/apartment-details-dialog';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [selectedApartment, setSelectedApartment] = useState<Apartment | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Загружаем данные только на клиенте
    setApartments(getApartments());
    setIsLoading(false);
  }, []);

  const handleView = (apartment: Apartment) => {
    setSelectedApartment(apartment);
    setIsDetailsOpen(true);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">
            DreamHome
          </div>
          <Link href="/admin">
            <Button variant="outline">Админ-панель</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Найдите квартиру своей мечты
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Лучшие предложения от застройщиков. Без посредников и комиссий.
            Просторные планировки, отличные виды и развитая инфраструктура.
          </p>
          <Button size="lg" className="text-lg px-8">
            Смотреть каталог
          </Button>
        </div>
      </section>

      {/* Catalog */}
      <section className="py-16 container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center">Актуальные предложения</h2>
        
        {isLoading ? (
           <div className="text-center py-20 text-muted-foreground">
             Загрузка...
           </div>
        ) : apartments.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            Пока нет доступных квартир. Загляните в админку, чтобы добавить их.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {apartments.map((apt) => (
              <ApartmentCard key={apt.id} apartment={apt} onView={handleView} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 mt-20">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 DreamHome. Все права защищены.</p>
        </div>
      </footer>

      <ApartmentDetailsDialog 
        apartment={selectedApartment}
        open={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
      />
    </div>
  );
}
