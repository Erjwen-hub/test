<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
 public function up(): void { Schema::create('products', function (Blueprint $table) {
  $table->id(); $table->foreignId('category_id')->constrained()->restrictOnDelete(); $table->foreignId('brand_id')->nullable()->constrained('brands')->nullOnDelete();
  $table->string('name'); $table->text('description')->nullable(); $table->decimal('selling_price',12,2)->default(0); $table->decimal('purchase_price',12,2)->default(0); $table->unsignedInteger('quantity')->default(0); $table->boolean('is_active')->default(true); $table->timestamps();
 }); }
 public function down(): void { Schema::dropIfExists('products'); }
};
