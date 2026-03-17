'use client'

import { Product } from '@/app/page'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

interface AdminProductTableProps {
  products: Product[]
  onDelete: (id: string) => Promise<void>
}

export default function AdminProductTable({
  products,
  onDelete,
}: AdminProductTableProps) {
  return (
    <Card className="border-slate-700 bg-slate-900/50 overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-800/50">
          <TableRow className="border-slate-700 hover:bg-slate-800/50">
            <TableHead>Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Featured</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id} className="border-slate-700 hover:bg-slate-800/30">
              <TableCell>
                <div className="flex items-center gap-3">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-slate-400 line-clamp-1">
                      {product.description}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="font-medium">${product.price.toFixed(2)}</TableCell>
              <TableCell>
                {product.featured ? (
                  <Badge className="bg-blue-600">Featured</Badge>
                ) : (
                  <Badge variant="outline">Regular</Badge>
                )}
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(product.id)}
                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
