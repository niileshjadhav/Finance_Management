import {
  DefaultNamingStrategy,
  NamingStrategyInterface,
} from 'typeorm';
import { snakeCase } from 'typeorm/util/StringUtils';

export class SnakeNamingStrategy
  extends DefaultNamingStrategy
  implements NamingStrategyInterface
{
  tableName(
    targetName: string,
    userSpecifiedName?: string,
  ): string {
    return userSpecifiedName ?? snakeCase(targetName);
  }

  columnName(
    propertyName: string,
    customName: string,
    embeddedPrefixes: string[],
  ): string {
    return snakeCase(
      [...embeddedPrefixes, customName || propertyName].join('_'),
    );
  }

  relationName(propertyName: string): string {
    return snakeCase(propertyName);
  }

  joinColumnName(
    relationName: string,
    referencedColumnName: string,
  ): string {
    return snakeCase(`${relationName}_${referencedColumnName}`);
  }

  joinTableName(
    firstTableName: string,
    secondTableName: string,
    firstPropertyName: string,
    secondPropertyName: string,
  ): string {
    return snakeCase(
      `${firstTableName}_${firstPropertyName.replace(/\./g, '_')}_${secondTableName}`,
    );
  }

  joinTableColumnName(
    tableName: string,
    propertyName: string,
    columnName?: string,
  ): string {
    return snakeCase(`${tableName}_${columnName ?? propertyName}`);
  }

  classTableInheritanceParentColumnName(
    parentTableName: string,
    parentTableIdPropertyName: string,
  ): string {
    return snakeCase(
      `${parentTableName}_${parentTableIdPropertyName}`,
    );
  }

  eagerJoinRelationAlias(alias: string, propertyPath: string): string {
    return `${alias}__${snakeCase(propertyPath.replace('.', '_'))}`;
  }

  foreignKeyName(
    tableOrName: string,
    columnNames: string[],
  ): string {
    return `fk_${snakeCase(tableOrName)}_${columnNames
      .map(snakeCase)
      .join('_')}`;
  }

  indexName(
    tableOrName: string,
    columnNames: string[],
  ): string {
    return `idx_${snakeCase(tableOrName)}_${columnNames
      .map(snakeCase)
      .join('_')}`;
  }

  uniqueConstraintName(
    tableOrName: string,
    columnNames: string[],
  ): string {
    return `uq_${snakeCase(tableOrName)}_${columnNames
      .map(snakeCase)
      .join('_')}`;
  }
}