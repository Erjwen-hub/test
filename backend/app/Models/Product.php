<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Product extends Model { protected $fillable=['category_id','brand_id','name','description','image_path','selling_price','purchase_price','quantity','is_active']; protected $casts=['selling_price'=>'decimal:2','purchase_price'=>'decimal:2','is_active'=>'boolean']; public function category(){return $this->belongsTo(Category::class);} public function brand(){return $this->belongsTo(Brand::class);} public function stores(){return $this->belongsToMany(Store::class,'product_store')->withPivot(['quantity','minimum_quantity'])->withTimestamps();} public function carts(){return $this->belongsToMany(Cart::class,'cart_items')->withPivot('quantity')->withTimestamps();} }
