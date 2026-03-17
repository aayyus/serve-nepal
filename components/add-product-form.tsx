'use client'

import { useState } from 'react'
import { Product } from '@/app/page'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Alert } from '@/components/ui/alert'
import { Spinner } from '@/components/ui/spinner'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { ImageIcon, Cpu, HardDrive, MemoryStick, Monitor, Star } from 'lucide-react'

interface AddProductFormProps {
  onProductAdded: (product: Product) => void
  onCancel: () => void
}

export default function AddProductForm({
  onProductAdded,
  onCancel,
}: AddProductFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image_url: '',
    processor: '',
    ram: '',
    storage: '',
    display: '',
    featured: false,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (!formData.name || !formData.price) {
        setError('Please fill in name and price')
        setLoading(false)
        return
      }

      const specs: Record<string, string> = {}
      if (formData.processor) specs.processor = formData.processor
      if (formData.ram) specs.ram = formData.ram
      if (formData.storage) specs.storage = formData.storage
      if (formData.display) specs.display = formData.display

      const supabase = createClient()
      const { data, error: insertError } = await supabase
        .from('products')
        .insert([
          {
            name: formData.name,
            description: formData.description,
            price: parseFloat(formData.price),
            image_url: formData.image_url || null,
            specs,
            featured: formData.featured,
          },
        ])
        .select()

      if (insertError) throw insertError

      if (data && data[0]) {
        onProductAdded(data[0])
        setFormData({
          name: '',
          description: '',
          price: '',
          image_url: '',
          processor: '',
          ram: '',
          storage: '',
          display: '',
          featured: false,
        })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add product')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h3 className="text-xl font-bold mb-6">Add New Product</h3>

      {error && <Alert variant="destructive" className="mb-6">{error}</Alert>}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Product Name *</Label>
            <Input
              id="name"
              name="name"
              placeholder="e.g., ProBook X1"
              value={formData.name}
              onChange={handleChange}
              disabled={loading}
              className="mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="price">Price ($) *</Label>
            <Input
              id="price"
              name="price"
              type="number"
              placeholder="1299.99"
              value={formData.price}
              onChange={handleChange}
              disabled={loading}
              className="mt-1"
              step="0.01"
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            placeholder="Describe the product features and benefits..."
            value={formData.description}
            onChange={handleChange}
            disabled={loading}
            className="mt-1 min-h-24"
          />
        </div>

        <div>
          <Label htmlFor="image_url" className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4" />
            Image URL
          </Label>
          <Input
            id="image_url"
            name="image_url"
            placeholder="https://example.com/image.jpg"
            value={formData.image_url}
            onChange={handleChange}
            disabled={loading}
            className="mt-1"
          />
        </div>

        {/* Specifications */}
        <div className="border-t pt-6">
          <h4 className="font-semibold mb-4">Specifications</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="processor" className="flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                Processor
              </Label>
              <Input
                id="processor"
                name="processor"
                placeholder="e.g., Intel Core i7-13700H"
                value={formData.processor}
                onChange={handleChange}
                disabled={loading}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="ram" className="flex items-center gap-2">
                <MemoryStick className="w-4 h-4" />
                RAM
              </Label>
              <Input
                id="ram"
                name="ram"
                placeholder="e.g., 16GB DDR5"
                value={formData.ram}
                onChange={handleChange}
                disabled={loading}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="storage" className="flex items-center gap-2">
                <HardDrive className="w-4 h-4" />
                Storage
              </Label>
              <Input
                id="storage"
                name="storage"
                placeholder="e.g., 512GB NVMe SSD"
                value={formData.storage}
                onChange={handleChange}
                disabled={loading}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="display" className="flex items-center gap-2">
                <Monitor className="w-4 h-4" />
                Display
              </Label>
              <Input
                id="display"
                name="display"
                placeholder={'e.g., 14" 4K IPS'}
                value={formData.display}
                onChange={handleChange}
                disabled={loading}
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* Featured Toggle */}
        <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
          <Switch
            id="featured"
            checked={formData.featured}
            onCheckedChange={(checked) =>
              setFormData((prev) => ({ ...prev, featured: checked }))
            }
            disabled={loading}
          />
          <Label htmlFor="featured" className="cursor-pointer flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500" />
            Mark as featured product
          </Label>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            disabled={loading}
            className="flex-1"
          >
            {loading ? (
              <>
                <Spinner className="h-4 w-4 mr-2" />
                Adding...
              </>
            ) : (
              'Add Product'
            )}
          </Button>
          <Button
            type="button"
            onClick={onCancel}
            disabled={loading}
            variant="outline"
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
