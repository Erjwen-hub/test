<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Order extends Model { protected $fillable=['user_id','address_id','order_date','total','status','coupon_code','discount_amount','tax_amount']; protected $casts=['order_date'=>'datetime','total'=>'decimal:2','discount_amount'=>'decimal:2','tax_amount'=>'decimal:2']; public function user(){return $this->belongsTo(User::class);} public function address(){return $this->belongsTo(Address::class);} public function items(){return $this->hasMany(OrderItem::class,'order_id','id');} public function payment(){return $this->hasOne(Payment::class);} }
