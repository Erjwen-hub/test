<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Payment extends Model { protected $fillable=['order_id','amount','payment_status','payment_date','payment_method','transaction_id','receipt_path']; protected $casts=['amount'=>'decimal:2','payment_date'=>'datetime']; public function order(){return $this->belongsTo(Order::class);} }
