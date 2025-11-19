import React, { useState, useEffect } from 'react';
import { pca } from '@/config/pca';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface AddressData {
  province?: string;
  city?: string;
  district?: string;
}

interface AddressSelectorProps {
  onChange: (address: AddressData | null) => void;
  defaultAddress?: AddressData;
  className?: string;
  label?: string;
}

export const AddressSelector: React.FC<AddressSelectorProps> = ({
  onChange,
  defaultAddress,
  className,
  label = '所在地'
}) => {
  // 从pca数据中提取省份列表
  const provinces = Object.keys(pca);
  
  // 状态管理
  const [selectedProvince, setSelectedProvince] = useState<string>(defaultAddress?.province || '');
  const [selectedCity, setSelectedCity] = useState<string>(defaultAddress?.city || '');
  const [selectedDistrict, setSelectedDistrict] = useState<string>(defaultAddress?.district || '');
  
  // 城市和区县列表
  const cities = selectedProvince ? Object.keys(pca[selectedProvince]) : [];
  const districts = selectedProvince && selectedCity ? pca[selectedProvince][selectedCity] : [];

  // 处理省份选择变化
  const handleProvinceChange = (value: string) => {
    setSelectedProvince(value);
    setSelectedCity('');
    setSelectedDistrict('');
  };

  // 处理城市选择变化
  const handleCityChange = (value: string) => {
    setSelectedCity(value);
    setSelectedDistrict('');
  };

  // 处理区县选择变化
  const handleDistrictChange = (value: string) => {
    setSelectedDistrict(value);
  };

  // 清空选择
  const handleClear = () => {
    setSelectedProvince('');
    setSelectedCity('');
    setSelectedDistrict('');
    onChange(null);
  };

  // 当选择变化时，更新父组件
  useEffect(() => {
    if (selectedProvince || selectedCity || selectedDistrict) {
      onChange({
        province: selectedProvince || undefined,
        city: selectedCity || undefined,
        district: selectedDistrict || undefined
      });
    } else {
      onChange(null);
    }
  }, [selectedProvince, selectedCity, selectedDistrict, onChange]);

  // 完整地址回显
  const fullAddress = [selectedProvince, selectedCity, selectedDistrict]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cn('space-y-2', className)}>
      {label && <Label>{label}</Label>}
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* 省份选择 */}
        <Select value={selectedProvince} onValueChange={handleProvinceChange}>
          <SelectTrigger>
            <SelectValue placeholder="请选择省份" />
          </SelectTrigger>
          <SelectContent>
            {provinces.map((province) => (
              <SelectItem key={province} value={province}>
                {province}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* 城市选择 */}
        <Select value={selectedCity} onValueChange={handleCityChange} disabled={!selectedProvince}>
          <SelectTrigger>
            <SelectValue placeholder="请选择城市" />
          </SelectTrigger>
          <SelectContent>
            {cities.map((city) => (
              <SelectItem key={city} value={city}>
                {city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* 区县选择 */}
        <Select 
          value={selectedDistrict} 
          onValueChange={handleDistrictChange} 
          disabled={!selectedProvince || !selectedCity}
        >
          <SelectTrigger>
            <SelectValue placeholder="请选择区县" />
          </SelectTrigger>
          <SelectContent>
            {districts.map((district) => (
              <SelectItem key={district} value={district}>
                {district}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* 完整地址回显 */}
      {fullAddress && (
        <div className="flex items-center justify-between pt-2">
          <div className="text-sm text-muted-foreground">
            已选择: {fullAddress}
          </div>
          <Button variant="ghost" size="sm" onClick={handleClear}>
            清空
          </Button>
        </div>
      )}
    </div>
  );
};