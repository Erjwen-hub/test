<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Store extends Model { protected $fillable=['name','code','location','phone','is_active']; protected $casts=['is_active'=>'boolean']; public function products(){return $this->belongsToMany(Product::class,'product_store')->withPivot(['quantity','minimum_quantity'])->withTimestamps();} }
