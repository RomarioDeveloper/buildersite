
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  Apartment, 
  getApartments, 
  saveApartment, 
  deleteApartment 
} from '@/lib/store';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ApartmentFormDialog } from '@/components/apartment-form-dialog';
import { toast } from 'sonner';
import { Trash2, Pencil, Plus, ArrowLeft } from 'lucide-react';

export default function AdminPage() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApartment, setEditingApartment] = useState<Apartment | null>(null);

  useEffect(() => {
    setApartments(getApartments());
  }, []);

  const handleCreate = () => {
    setEditingApartment(null);
    setIsFormOpen(true);
  };

  const handleEdit = (apt: Apartment) => {
    setEditingApartment(apt);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Вы уверены, что хотите удалить эту квартиру?')) {
      const updated = deleteApartment(id);
      setApartments(updated);
      toast.success('Квартира удалена');
    }
  };

  const handleSave = (aptData: any) => {
    const updated = saveApartment(aptData);
    setApartments(updated);
    toast.success(editingApartment ? 'Квартира обновлена' : 'Квартира добавлена');
    setIsFormOpen(false);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Управление квартирами</h1>
        </div>
        <Button onClick={handleCreate}>
          <Plus className="w-4 h-4 mr-2" /> Добавить квартиру
        </Button>
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Название</TableHead>
              <TableHead>Адрес</TableHead>
              <TableHead>Цена</TableHead>
              <TableHead>Комнаты</TableHead>
              <TableHead>Площадь</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {apartments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  Нет добавленных квартир
                </TableCell>
              </TableRow>
            ) : (
              apartments.map((apt) => (
                <TableRow key={apt.id}>
                  <TableCell className="font-medium">{apt.title}</TableCell>
                  <TableCell>{apt.address}</TableCell>
                  <TableCell>{formatPrice(apt.price)}</TableCell>
                  <TableCell>{apt.rooms === 0 ? 'Студия' : apt.rooms}</TableCell>
                  <TableCell>{apt.area} м²</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(apt)}>
                      <Pencil className="w-4 h-4 text-blue-500" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(apt.id)}>
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <ApartmentFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        apartmentToEdit={editingApartment}
        onSave={handleSave}
      />
    </div>
  );
}

