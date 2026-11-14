package com.example.demo.Domain.Common.Dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductDTO {
    private String id;
    private String name;
    private String category;
    private String material;
    private Long price;
    private String description;
    private String care;
    private List<ColorDTO> colors;
    private List<SizeDTO> sizes;
    private List<String> images;
}
