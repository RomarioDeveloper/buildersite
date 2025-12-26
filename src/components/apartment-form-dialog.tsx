
import { useEffect, useState } from "react";
import { Apartment } from "@/lib/store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ApartmentFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  apartmentToEdit?: Apartment | null;
  onSave: (apartment: Omit<Apartment, "id" | "createdAt"> & { id?: string }) => void;
}

const DEFAULT_FORM_STATE = {
  title: "",
  price: "",
  address: "",
  rooms: "1",
  area: "",
  floor: "",
  totalFloors: "",
  description: "",
  imageUrl: "",
};

export function ApartmentFormDialog({
  open,
  onOpenChange,
  apartmentToEdit,
  onSave,
}: ApartmentFormDialogProps) {
  const [formData, setFormData] = useState(DEFAULT_FORM_STATE);

  useEffect(() => {
    if (apartmentToEdit) {
      setFormData({
        title: apartmentToEdit.title,
        price: apartmentToEdit.price.toString(),
        address: apartmentToEdit.address,
        rooms: apartmentToEdit.rooms.toString(),
        area: apartmentToEdit.area.toString(),
        floor: apartmentToEdit.floor.toString(),
        totalFloors: apartmentToEdit.totalFloors.toString(),
        description: apartmentToEdit.description,
        imageUrl: apartmentToEdit.imageUrl,
      });
    } else {
      setFormData(DEFAULT_FORM_STATE);
    }
  }, [apartmentToEdit, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: apartmentToEdit?.id,
      title: formData.title,
      price: Number(formData.price),
      address: formData.address,
      rooms: Number(formData.rooms),
      area: Number(formData.area),
      floor: Number(formData.floor),
      totalFloors: Number(formData.totalFloors),
      description: formData.description,
      imageUrl: formData.imageUrl || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2000&auto=format&fit=crop", // Fallback image
    });
    onOpenChange(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {apartmentToEdit ? "Редактировать квартиру" : "Добавить новую квартиру"}
            </DialogTitle>
            <DialogDescription>
              Заполните информацию о квартире. Нажмите сохранить, когда закончите.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Название</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="ЖК Солнечный"
                  required
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Цена (₽)</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  required
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Адрес</Label>
              <Input
                id="address"
                name="address"
                required
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rooms">Количество комнат</Label>
                <Select
                  value={formData.rooms}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, rooms: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Студия</SelectItem>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="4">4+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="area">Площадь (м²)</Label>
                <Input
                  id="area"
                  name="area"
                  type="number"
                  step="0.1"
                  required
                  value={formData.area}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="floor">Этаж</Label>
                <Input
                  id="floor"
                  name="floor"
                  type="number"
                  required
                  value={formData.floor}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalFloors">Всего этажей</Label>
                <Input
                  id="totalFloors"
                  name="totalFloors"
                  type="number"
                  required
                  value={formData.totalFloors}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Описание</Label>
              <Textarea
                id="description"
                name="description"
                rows={4}
                required
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageUrl">Ссылка на фото</Label>
              <Input
                id="imageUrl"
                name="imageUrl"
                placeholder="https://..."
                value={formData.imageUrl}
                onChange={handleChange}
              />
              <p className="text-xs text-muted-foreground">
                Оставьте пустым для стандартного изображения
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Сохранить</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

