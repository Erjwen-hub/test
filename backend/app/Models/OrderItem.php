<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class OrderItem extends Model { public $incrementing=false; protected $primaryKey=null; protected $fillable=['order_id','product_id','quantity','price','discount','costs','shipping_cost']; protected $casts=['price'=>'decimal:2','discount'=>'decimal:2','costs'=>'decimal:2','shipping_cost'=>'decimal:2']; public function order(){return $this->belongsTo(Order::class);} public function product(){return $this->belongsTo(Product::class);} }
