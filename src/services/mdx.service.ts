import { compile } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import remarkFrontmatter from 'remark-frontmatter';
import matter from 'gray-matter';
import type { MDXMetadata } from '@/types/blog.types';

export class MDXService {
  async parseMDX(content: string) {
    const { data: frontmatter, content: mdxContent } = matter(content);

    return {
      frontmatter,
      content: mdxContent,
    };
  }

  async compileMDX(content: string) {
    try {
      const compiled = await compile(content, {
        remarkPlugins: [remarkGfm, remarkFrontmatter],
        outputFormat: 'function-body',
      });

      return String(compiled);
    } catch (error) {
      throw new Error(`MDX compilation failed: ${(error as Error).message}`);
    }
  }

  async validateMDX(content: string): Promise<{ valid: boolean; error?: string }> {
    try {
      await this.compileMDX(content);
      return { valid: true };
    } catch (error) {
      return {
        valid: false,
        error: (error as Error).message,
      };
    }
  }

  extractMetadata(content: string): MDXMetadata {
    const words = content.trim().split(/\s+/).length;
    const readingTime = Math.ceil(words / 200);

    const codeBlockRegex = /```(\w+)?[\s\S]*?```/g;
    const codeBlocks = content.match(codeBlockRegex) || [];
    const codeLanguages = [
      ...new Set(
        codeBlocks
          .map((block) => {
            const match = block.match(/```(\w+)/);
            return match ? match[1] : null;
          })
          .filter(Boolean) as string[]
      ),
    ];

    const excerptMatch = content.replace(codeBlockRegex, '').match(/^[\s\S]{0,200}[.!?]/);
    const excerpt = excerptMatch ? excerptMatch[0].trim() : content.slice(0, 200).trim();

    return {
      wordCount: words,
      readingTime,
      hasCode: codeBlocks.length > 0,
      codeLanguages,
      excerpt,
    };
  }

  extractImages(content: string): string[] {
    const imageRegex = /!\[.*?\]\((.*?)\)/g;
    const images: string[] = [];
    let match;

    while ((match = imageRegex.exec(content)) !== null) {
      images.push(match[1]);
    }

    return images;
  }

  replaceImageUrls(content: string, urlMap: Map<string, string>): string {
    let updatedContent = content;

    for (const [oldUrl, newUrl] of urlMap) {
      const regex = new RegExp(
        `!\\[([^\\]]*)\\]\\(${oldUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`,
        'g'
      );
      updatedContent = updatedContent.replace(regex, `![$1](${newUrl})`);
    }

    return updatedContent;
  }
}

export const mdxService = new MDXService();
