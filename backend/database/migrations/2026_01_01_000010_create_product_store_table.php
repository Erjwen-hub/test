<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
 public function up(): void { Schema::create('product_store', function (Blueprint $table) {
  $table->foreignId('store_id')->constrained('stores')->cascadeOnDelete(); $table->foreignId('product_id')->constrained('products')->cascadeOnDelete(); $table->unsignedInteger('quantity')->default(0); $table->unsignedInteger('minimum_quantity')->default(0); $table->timestamps(); $table->primary(['store_id','product_id']);
 }); }
 public function down(): void { Schema::dropIfExists('product_store'); }
};
